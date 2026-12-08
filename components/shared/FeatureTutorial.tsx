'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, CheckCircle2, RotateCcw, X } from 'lucide-react';
import { ModalPortal } from '@/components/shared/ModalPortal';
import { useFeatureTutorial } from '@/hooks/useFeatureTutorial';
import type { TooltipPosition, TutorialPageKey } from '@/config/tutorials';

interface FeatureTutorialProps {
  pageKey: TutorialPageKey;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const CARD_WIDTH = 340;
const CARD_EST_HEIGHT = 230;
const SPOTLIGHT_PAD = 8;
const VIEWPORT_MARGIN = 16;

function computeDesktopPopoverStyle(
  rect: SpotlightRect | null,
  preferred: TooltipPosition
): React.CSSProperties {
  if (!rect || preferred === 'center' || typeof window === 'undefined') {
    return {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: CARD_WIDTH,
    };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(CARD_WIDTH, vw - VIEWPORT_MARGIN * 2);

  const clampX = (x: number) => Math.min(Math.max(VIEWPORT_MARGIN, x), vw - w - VIEWPORT_MARGIN);
  const clampY = (y: number) =>
    Math.min(Math.max(VIEWPORT_MARGIN, y), vh - CARD_EST_HEIGHT - VIEWPORT_MARGIN);

  const centeredX = rect.left + rect.width / 2 - w / 2;
  const centeredY = rect.top + rect.height / 2 - CARD_EST_HEIGHT / 2;

  const canBottom = rect.top + rect.height + 16 + CARD_EST_HEIGHT <= vh - VIEWPORT_MARGIN;
  const canTop = rect.top - 16 - CARD_EST_HEIGHT >= VIEWPORT_MARGIN;
  const canLeft = rect.left - 16 - w >= VIEWPORT_MARGIN;
  const canRight = rect.left + rect.width + 16 + w <= vw - VIEWPORT_MARGIN;

  let chosen = preferred;
  if (chosen === 'bottom' && !canBottom) chosen = canTop ? 'top' : canLeft ? 'left' : canRight ? 'right' : 'bottom';
  if (chosen === 'top' && !canTop) chosen = canBottom ? 'bottom' : canLeft ? 'left' : canRight ? 'right' : 'top';
  if (chosen === 'left' && !canLeft) chosen = canRight ? 'right' : canBottom ? 'bottom' : 'top';
  if (chosen === 'right' && !canRight) chosen = canLeft ? 'left' : canBottom ? 'bottom' : 'top';

  if (chosen === 'bottom') {
    return { position: 'fixed', top: clampY(rect.top + rect.height + 14), left: clampX(centeredX), width: w };
  }
  if (chosen === 'top') {
    return { position: 'fixed', top: clampY(rect.top - CARD_EST_HEIGHT - 14), left: clampX(centeredX), width: w };
  }
  if (chosen === 'left') {
    return { position: 'fixed', top: clampY(centeredY), left: clampX(rect.left - w - 16), width: w };
  }
  return { position: 'fixed', top: clampY(centeredY), left: clampX(rect.left + rect.width + 16), width: w };
}

export function FeatureTutorial({ pageKey }: FeatureTutorialProps) {
  const {
    isOpen,
    showFollowUpModal,
    stepIndex,
    totalSteps,
    steps,
    currentStep,
    pageTitle,
    next,
    back,
    goToStep,
    dismiss,
    disableForever,
    chooseRemindNextLogin,
    chooseGotItForever,
  } = useFeatureTutorial(pageKey);

  const [spotlightRect, setSpotlightRect] = useState<SpotlightRect | null>(null);
  const [navbarBottom, setNavbarBottom] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  // Distinguish user-driven mobile scroll changes from button-driven step changes
  const scrollDrivenChangeRef = useRef(false);
  const ignoreScrollUntilRef = useRef(0);

  const measureTarget = useCallback(() => {
    if (typeof window === 'undefined' || !currentStep) {
      setSpotlightRect(null);
      return;
    }

    setIsMobileViewport(window.innerWidth < 768);

    // Exclude the sticky top Navbar from the spotlight area
    const headerEl = document.querySelector('header');
    const headerBottom = headerEl ? Math.max(0, Math.ceil(headerEl.getBoundingClientRect().bottom)) : 0;
    setNavbarBottom(headerBottom);

    const el = document.getElementById(currentStep.targetElementId);
    if (!el) {
      setSpotlightRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) {
      setSpotlightRect(null);
      return;
    }

    // Clamp spotlight top strictly below the navbar so the nav bar is never included in the light
    const rawTop = r.top - SPOTLIGHT_PAD;
    const rawBottom = r.bottom + SPOTLIGHT_PAD;
    const clampedTop = Math.max(rawTop, headerBottom + 8);
    const clampedHeight = rawBottom - clampedTop;

    if (clampedHeight <= 24) {
      setSpotlightRect(null);
      return;
    }

    setSpotlightRect({
      top: clampedTop,
      left: r.left - SPOTLIGHT_PAD,
      width: r.width + SPOTLIGHT_PAD * 2,
      height: clampedHeight,
    });
  }, [currentStep]);

  // Smooth-scroll target into view when opened or navigated via buttons (skipped when user scrolled there on mobile)
  useEffect(() => {
    if (!isOpen || !currentStep) return;

    if (scrollDrivenChangeRef.current) {
      scrollDrivenChangeRef.current = false;
      const frame = requestAnimationFrame(measureTarget);
      return () => cancelAnimationFrame(frame);
    }

    const el = document.getElementById(currentStep.targetElementId);
    if (el) {
      ignoreScrollUntilRef.current = Date.now() + 550;
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    const initialTimer = setTimeout(measureTarget, 80);
    const settleTimer = setTimeout(measureTarget, 400);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(settleTimer);
    };
  }, [isOpen, currentStep, measureTarget]);

  // Keep spotlight synced on scroll/resize AND auto-advance steps as the user scrolls on mobile
  useEffect(() => {
    if (!isOpen) return;

    const handleScrollOrResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobileViewport(mobile);

      if (mobile && Date.now() > ignoreScrollUntilRef.current && steps.length > 1) {
        // Focus band sits in the visible area above the bottom sheet
        const focusY = Math.max(96, (window.innerHeight - 230) * 0.45);
        let bestIdx = stepIndex;
        let bestDist = Infinity;

        for (let i = 0; i < steps.length; i++) {
          const el = document.getElementById(steps[i].targetElementId);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;

          // Distance from focusY to the element's vertical interval (0 if focusY is inside the element)
          const dist =
            focusY >= r.top && focusY <= r.bottom
              ? 0
              : Math.min(Math.abs(r.top - focusY), Math.abs(r.bottom - focusY));

          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }

        if (bestIdx !== stepIndex) {
          scrollDrivenChangeRef.current = true;
          goToStep(bestIdx);
          return;
        }
      }

      measureTarget();
    };

    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize);
    };
  }, [isOpen, steps, stepIndex, goToStep, measureTarget]);

  // Keyboard shortcuts: Escape to dismiss, ArrowRight/ArrowLeft to navigate
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') back();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dismiss, next, back]);

  if (showFollowUpModal) {
    return (
      <ModalPortal>
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#2A162B]/45 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Materna tutorial preference"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#EFE1ED] shadow-[0_20px_50px_rgba(42,22,43,0.22)] space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF2F7] border border-[#EFE0ED] text-[11px] font-bold uppercase tracking-wider text-[#9E4875]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Guided Tutorial Preference</span>
              </span>
              <button
                type="button"
                onClick={chooseRemindNextLogin}
                aria-label="Close tutorial preference dialog"
                className="w-8 h-8 rounded-full bg-[#FAF4F9] hover:bg-[#F3E7F2] text-[#6B466D] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif text-xl font-bold text-[#2A162B] leading-snug">
                Did you get the hang of the Materna tutorial?
              </h3>
              <p className="text-xs sm:text-sm text-[#5E4660] leading-relaxed">
                This choice is only for the guided page tutorials. Choose whether to turn off automatic tutorials now or get one quick tutorial refresher on your next login.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={chooseGotItForever}
                className="w-full py-3 px-4 rounded-2xl bg-[#9E4875] hover:bg-[#863B62] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>I got it — don&apos;t show tutorials again</span>
              </button>

              <button
                type="button"
                onClick={chooseRemindNextLogin}
                className="w-full py-3 px-4 rounded-2xl bg-[#FAF4F9] hover:bg-[#F3E7F2] border border-[#EBDCE9] text-[#4C3053] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#9E4875] shrink-0" />
                <span>Remind me on my next login</span>
              </button>
            </div>

            <p className="text-[11px] text-[#8C728C] text-center leading-relaxed pt-1">
              After your next login, tutorials will only reappear if you haven&apos;t logged in for a month—or anytime you tap the <strong>?</strong> icon.
            </p>
          </div>
        </div>
      </ModalPortal>
    );
  }

  if (!isOpen || !currentStep) return null;

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;

  const hasVisibleSpotlight =
    spotlightRect !== null &&
    typeof window !== 'undefined' &&
    spotlightRect.top + spotlightRect.height > 0 &&
    spotlightRect.top < window.innerHeight;

  return (
    <ModalPortal>
      <div
        className={`fixed inset-0 z-[70] ${isMobileViewport ? 'pointer-events-none' : ''}`}
        role="dialog"
        aria-modal={!isMobileViewport}
        aria-label={`${pageTitle} guided walkthrough`}
      >
        {/* Desktop backdrop click-to-dismiss (omitted on mobile so users can scroll freely) */}
        {!isMobileViewport && (
          <div
            onClick={dismiss}
            className={`fixed inset-0 transition-opacity duration-200 ${
              hasVisibleSpotlight ? 'bg-transparent' : 'bg-[#2A162B]/45 backdrop-blur-[2px]'
            }`}
          />
        )}

        {/* Soft Feathered Spotlight Cutout clipped cleanly below the sticky Navbar */}
        {hasVisibleSpotlight && spotlightRect && (
          <div
            aria-hidden="true"
            className="fixed inset-x-0 bottom-0 overflow-hidden pointer-events-none"
            style={{ top: navbarBottom }}
          >
            <div
              className="fixed pointer-events-none rounded-3xl sm:rounded-[34px] transition-all duration-300 ease-out"
              style={{
                top: spotlightRect.top,
                left: spotlightRect.left,
                width: spotlightRect.width,
                height: spotlightRect.height,
                boxShadow: isMobileViewport
                  ? 'inset 0 0 22px 4px rgba(255, 248, 252, 0.45), 0 0 28px 6px rgba(158, 72, 117, 0.18), 0 0 0 9999px rgba(42, 22, 43, 0.30)'
                  : 'inset 0 0 26px 6px rgba(255, 248, 252, 0.5), 0 0 34px 8px rgba(158, 72, 117, 0.22), 0 0 0 9999px rgba(42, 22, 43, 0.36)',
              }}
            />
          </div>
        )}

        {/* Tutorial Popover Card (Floating on Desktop; Non-blocking Bottom Sheet on Mobile) */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={
            isMobileViewport
              ? undefined
              : computeDesktopPopoverStyle(
                  hasVisibleSpotlight ? spotlightRect : null,
                  currentStep.position
                )
          }
          className={
            isMobileViewport
              ? 'pointer-events-auto fixed inset-x-3 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-[75] bg-white rounded-3xl border border-[#EFE1ED] shadow-[0_20px_50px_rgba(42,22,43,0.22)] p-4 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-200'
              : 'z-[75] bg-white rounded-3xl border border-[#EFE1ED] shadow-[0_20px_50px_rgba(42,22,43,0.22)] p-5 space-y-3.5 animate-in fade-in zoom-in-95 duration-200'
          }
        >
          {/* Top Row: Step Counter Pill + Scroll Hint (Mobile) + Close */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF2F7] border border-[#EFE0ED] text-[11px] font-bold text-[#9E4875] whitespace-nowrap tabular-nums">
                <Sparkles className="w-3 h-3" />
                <span>
                  {stepIndex + 1} of {totalSteps}
                </span>
              </span>
              {isMobileViewport && (
                <span className="text-[11px] font-medium text-[#8C728C] whitespace-nowrap">
                  Scroll to explore
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Close tutorial"
              className="w-8 h-8 rounded-full bg-[#FAF4F9] hover:bg-[#F3E7F2] text-[#6B466D] flex items-center justify-center cursor-pointer transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Copy */}
          <div className="space-y-1">
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#2A162B] leading-snug">
              {currentStep.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5E4660] leading-relaxed">
              {currentStep.description}
            </p>
          </div>

          {/* Progress Dots */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === stepIndex
                    ? 'w-5 bg-[#9E4875]'
                    : i < stepIndex
                    ? 'w-2 bg-[#D9A7C2]'
                    : 'w-2 bg-[#EFE2EE]'
                }`}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <button
              type="button"
              onClick={dismiss}
              className="text-xs font-semibold text-[#7A617D] hover:text-[#2A162B] px-2 py-2 cursor-pointer transition-colors"
            >
              Skip
            </button>

            <div className="flex items-center gap-2">
              {!isFirst && (
                <button
                  type="button"
                  onClick={back}
                  className="px-3.5 py-2 rounded-full bg-[#FAF4F9] hover:bg-[#F3E7F2] border border-[#EBDCE9] text-[#5C3E60] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                onClick={next}
                className="px-4 py-2 rounded-full bg-[#9E4875] hover:bg-[#863B62] text-white text-xs font-bold inline-flex items-center gap-1 shadow-xs cursor-pointer transition-colors"
              >
                <span>{isLast ? 'Got it' : 'Next'}</span>
                {!isLast && <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Opt-out Footer */}
          <div className="pt-2 border-t border-[#F4EAF3] flex items-center justify-between gap-2 text-[11px]">
            <span className="text-[#8C728C]">Replay anytime via ?</span>
            <button
              type="button"
              onClick={disableForever}
              className="font-semibold text-[#8C5B8F] hover:text-[#9E2B4B] underline underline-offset-2 cursor-pointer transition-colors whitespace-nowrap"
            >
              Don&apos;t show tutorials again
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
