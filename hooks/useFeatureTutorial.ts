'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useMaterna } from '@/lib/context/MaternaContext';
import {
  TUTORIAL_CONFIG,
  MAX_AUTO_TUTORIAL_VIEWS,
  type TutorialPageKey,
  type TutorialStep,
} from '@/config/tutorials';

type TutorialViewsMap = Record<string, number | boolean | string>;

interface EffectiveTutorialState {
  viewCount: number;
  disabled: boolean;
  loginCount: number;
  remindNextLogin: boolean;
  returningAfterMonth: boolean;
  doneInCurrentSession: boolean;
}

function getEffectiveTutorialState(
  userId: string | undefined,
  pageKey: TutorialPageKey,
  dbViews: TutorialViewsMap | null | undefined,
  dbDisabled: boolean | undefined
): EffectiveTutorialState {
  let localViews: TutorialViewsMap = {};
  let localDisabled = false;
  let returningAfterMonth = false;
  let doneInCurrentSession = false;

  if (userId && typeof window !== 'undefined') {
    try {
      const rawViews = localStorage.getItem(`materna_tutorial_views_${userId}`);
      if (rawViews) {
        localViews = JSON.parse(rawViews) as TutorialViewsMap;
      }
      localDisabled = localStorage.getItem(`materna_tutorials_disabled_${userId}`) === 'true';
      returningAfterMonth = sessionStorage.getItem(`materna_tutorial_month_return_${userId}`) === '1';
      doneInCurrentSession =
        sessionStorage.getItem(`materna_tutorial_done_session_${userId}_${pageKey}`) === '1';
    } catch {
      // Ignore storage errors
    }
  }

  const merged: TutorialViewsMap = { ...localViews, ...(dbViews ?? {}) };
  const dbCount = typeof dbViews?.[pageKey] === 'number' ? (dbViews[pageKey] as number) : 0;
  const localCount = typeof localViews[pageKey] === 'number' ? (localViews[pageKey] as number) : 0;
  const viewCount = Math.max(dbCount, localCount);

  const loginCount =
    typeof merged._login_count === 'number' && merged._login_count > 0
      ? merged._login_count
      : 1;
  const remindNextLogin = merged._remind_next_login === true;

  return {
    viewCount,
    disabled: Boolean(dbDisabled) || localDisabled,
    loginCount,
    remindNextLogin,
    returningAfterMonth,
    doneInCurrentSession,
  };
}

function shouldAutoShowTutorial(state: EffectiveTutorialState): boolean {
  if (state.disabled || state.doneInCurrentSession) return false;

  // Login #1: show once per page (never repeats on refresh or tab reopen)
  if (state.loginCount <= 1) {
    return state.viewCount < 1;
  }

  // Login #2: show once more ONLY if user asked to be reminded on next login
  if (state.loginCount === 2) {
    return state.remindNextLogin && state.viewCount < MAX_AUTO_TUTORIAL_VIEWS;
  }

  // Login #3+: only show again if the user hasn't logged in for >= 1 month (30 days)
  return state.returningAfterMonth;
}

export interface UseFeatureTutorialResult {
  isOpen: boolean;
  showFollowUpModal: boolean;
  stepIndex: number;
  totalSteps: number;
  steps: TutorialStep[];
  currentStep: TutorialStep | null;
  pageTitle: string;
  isManualReplay: boolean;
  next: () => void;
  back: () => void;
  goToStep: (index: number) => void;
  dismiss: () => void;
  disableForever: () => void;
  chooseRemindNextLogin: () => void;
  chooseGotItForever: () => void;
  replay: () => void;
}

export function useFeatureTutorial(pageKey: TutorialPageKey): UseFeatureTutorialResult {
  const {
    profile,
    isInitialized,
    isAuthenticated,
    tutorialReplayRequest,
    recordTutorialView,
    scheduleNextLoginTutorialReminder,
    clearNextLoginTutorialReminder,
    disableAllTutorials,
  } = useMaterna();

  const config = TUTORIAL_CONFIG[pageKey];
  const steps = config?.steps ?? [];

  const [isOpen, setIsOpen] = useState(false);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [isManualReplay, setIsManualReplay] = useState(false);

  // Prevents auto-triggering more than once per pageKey visit
  const autoCheckedPageRef = useRef<TutorialPageKey | null>(null);
  const lastHandledNonceRef = useRef<number | null>(null);

  // Auto-show according to login count, next-login reminder, and 1-month inactivity rules
  useEffect(() => {
    if (autoCheckedPageRef.current === pageKey) return;
    if (!isInitialized || !isAuthenticated || !profile.onboarded || steps.length === 0) return;

    const effective = getEffectiveTutorialState(
      profile.id,
      pageKey,
      profile.tutorial_views,
      profile.tutorials_disabled
    );

    if (!shouldAutoShowTutorial(effective)) {
      autoCheckedPageRef.current = pageKey;
      return;
    }

    const timer = setTimeout(() => {
      autoCheckedPageRef.current = pageKey;
      setStepIndex(0);
      setIsManualReplay(false);
      setIsOpen(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [
    isInitialized,
    isAuthenticated,
    profile.id,
    profile.onboarded,
    profile.tutorial_views,
    profile.tutorials_disabled,
    pageKey,
    steps.length,
  ]);

  // Listen for manual Replay requests triggered from Navbar "?" button
  useEffect(() => {
    if (
      !tutorialReplayRequest ||
      tutorialReplayRequest.pageKey !== pageKey ||
      tutorialReplayRequest.nonce === lastHandledNonceRef.current
    ) {
      return;
    }
    lastHandledNonceRef.current = tutorialReplayRequest.nonce;
    const timer = setTimeout(() => {
      setShowFollowUpModal(false);
      setStepIndex(0);
      setIsManualReplay(true);
      setIsOpen(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [tutorialReplayRequest, pageKey]);

  const finishAndRecord = useCallback(
    (completedDashboardTour: boolean) => {
      setIsOpen(false);
      if (isManualReplay) return;

      const effective = getEffectiveTutorialState(
        profile.id,
        pageKey,
        profile.tutorial_views,
        profile.tutorials_disabled
      );

      void recordTutorialView(pageKey);

      // After finishing the dashboard tutorial on Login #1, ask whether to turn tutorials off
      // or remind them once more on their next login.
      if (
        completedDashboardTour &&
        pageKey === 'dashboard' &&
        effective.loginCount <= 1 &&
        !effective.disabled
      ) {
        setShowFollowUpModal(true);
        return;
      }

      // After completing the 2nd-login dashboard refresher, clear the one-time reminder flag
      // so future logins follow the 1-month inactivity rule.
      if (pageKey === 'dashboard' && effective.loginCount >= 2 && effective.remindNextLogin) {
        void clearNextLoginTutorialReminder();
      }
    },
    [
      isManualReplay,
      profile.id,
      profile.tutorial_views,
      profile.tutorials_disabled,
      pageKey,
      recordTutorialView,
      clearNextLoginTutorialReminder,
    ]
  );

  const next = useCallback(() => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      finishAndRecord(true);
    }
  }, [stepIndex, steps.length, finishAndRecord]);

  const back = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToStep = useCallback(
    (index: number) => {
      if (index < 0 || index >= steps.length) return;
      setStepIndex(index);
    },
    [steps.length]
  );

  const dismiss = useCallback(() => {
    finishAndRecord(pageKey === 'dashboard');
  }, [finishAndRecord, pageKey]);

  const disableForever = useCallback(() => {
    setIsOpen(false);
    setShowFollowUpModal(false);
    void disableAllTutorials();
  }, [disableAllTutorials]);

  const chooseGotItForever = useCallback(() => {
    setShowFollowUpModal(false);
    void disableAllTutorials();
  }, [disableAllTutorials]);

  const chooseRemindNextLogin = useCallback(() => {
    setShowFollowUpModal(false);
    void scheduleNextLoginTutorialReminder();
  }, [scheduleNextLoginTutorialReminder]);

  const replay = useCallback(() => {
    if (steps.length === 0) return;
    setShowFollowUpModal(false);
    setStepIndex(0);
    setIsManualReplay(true);
    setIsOpen(true);
  }, [steps.length]);

  return {
    isOpen,
    showFollowUpModal,
    stepIndex,
    totalSteps: steps.length,
    steps,
    currentStep: steps[stepIndex] ?? null,
    pageTitle: config?.pageTitle ?? 'Materna Guide',
    isManualReplay,
    next,
    back,
    goToStep,
    dismiss,
    disableForever,
    chooseRemindNextLogin,
    chooseGotItForever,
    replay,
  };
}
