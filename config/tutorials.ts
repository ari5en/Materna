export type TutorialPageKey = 'dashboard' | 'recovery' | 'mood' | 'profile';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right' | 'center';

export interface TutorialStep {
  targetElementId: string;
  title: string;
  description: string;
  position: TooltipPosition;
}

export interface PageTutorialConfig {
  pageKey: TutorialPageKey;
  route: string;
  pageTitle: string;
  steps: TutorialStep[];
}

export const MAX_AUTO_TUTORIAL_VIEWS = 2;

export const TUTORIAL_CONFIG: Record<TutorialPageKey, PageTutorialConfig> = {
  dashboard: {
    pageKey: 'dashboard',
    route: '/',
    pageTitle: 'Journey Dashboard',
    steps: [
      {
        targetElementId: 'tour-hero-milestone',
        title: 'Your Baby’s Weekly Snapshot',
        description:
          'Track your little one’s current week, developmental milestone, and gentle parent tips—all updated automatically from their birth date.',
        position: 'bottom',
      },
      {
        targetElementId: 'tour-quick-log',
        title: 'One-Tap Baby Care Logging',
        description:
          'Log feeds, wet or dirty diapers, and naps in one tap—even during late-night feeds. Tap any metric card for custom details or view history.',
        position: 'bottom',
      },
      {
        targetElementId: 'tour-nap-predictor',
        title: 'Adaptive Next Nap Predictor',
        description:
          'See when the next sleep sweet spot is approaching. Tap “Baby Went to Sleep” to run a live timer that auto-syncs when they wake up.',
        position: 'top',
      },
      {
        targetElementId: 'tour-milestones',
        title: 'Growth & Weekly Milestones',
        description:
          'Log weight and length to see WHO percentiles, check off this week’s milestone, or expand to preview the rest of the month.',
        position: 'top',
      },
      {
        targetElementId: 'tour-mood-quick',
        title: 'Check In With Yourself',
        description:
          'Your well-being matters just as much. Tap how you’re feeling for a quick check-in, or open Mood Logs for trends and journaling.',
        position: 'left',
      },
      {
        targetElementId: 'tour-serenity-player',
        title: 'Serenity Rhythms Soundscapes',
        description:
          'Play soothing womb white noise, rain, or calm piano to help baby settle—or to give yourself a quiet moment of rest.',
        position: 'left',
      },
    ],
  },

  recovery: {
    pageKey: 'recovery',
    route: '/recovery',
    pageTitle: 'Recovery & Nutrition',
    steps: [
      {
        targetElementId: 'tour-recovery-timeline',
        title: 'Your 4-Stage Healing Timeline',
        description:
          'Materna adapts your checkpoints, movements, and meals automatically to your current postpartum recovery stage.',
        position: 'bottom',
      },
      {
        targetElementId: 'tour-recovery-tabs',
        title: 'Switch Between Movement & Nutrition',
        description:
          'Toggle between Physical & Pelvic Floor healing and Nutrition & Lactation support anytime.',
        position: 'bottom',
      },
      {
        targetElementId: 'tour-recovery-movements',
        title: 'Gentle Daily Movements',
        description:
          'Hover (or tap “How to do it”) on any exercise for a visual posture guide and step-by-step instructions. Tap a card to mark it done.',
        position: 'left',
      },
    ],
  },

  mood: {
    pageKey: 'mood',
    route: '/mood',
    pageTitle: 'Mood Logs & Wellness',
    steps: [
      {
        targetElementId: 'tour-mood-checkin',
        title: 'Full Emotional Reflection',
        description:
          'Log your mood state, select postpartum context tags like Sleep Deprivation or Feeding, and add a short journal note.',
        position: 'right',
      },
      {
        targetElementId: 'tour-mood-trajectory',
        title: '7-Day Mood Trajectory',
        description:
          'Spot gentle patterns across your week so you know when to ask for extra rest or support.',
        position: 'top',
      },
      {
        targetElementId: 'tour-mood-breathing',
        title: '1-Minute Breathing Reset',
        description:
          'Whenever things feel overwhelming, start this guided 1-minute vagus nerve breathing reset to calm your nervous system.',
        position: 'left',
      },
    ],
  },

  profile: {
    pageKey: 'profile',
    route: '/profile',
    pageTitle: 'Profile & Privacy',
    steps: [
      {
        targetElementId: 'tour-profile-form',
        title: 'Keep Baby’s Details Up to Date',
        description:
          'Update your name, baby’s name, or birth date anytime—Materna recalculates wake windows and milestones automatically.',
        position: 'left',
      },
      {
        targetElementId: 'tour-profile-export',
        title: 'Export Care Reports for Your Doctor',
        description:
          'Download a branded Materna PDF report of your care logs, growth records, and reflections for pediatrician or OB/GYN visits.',
        position: 'top',
      },
    ],
  },
};

export function getTutorialPageKeyForPath(pathname: string): TutorialPageKey | null {
  if (pathname === '/' || pathname === '') return 'dashboard';
  if (pathname.startsWith('/recovery')) return 'recovery';
  if (pathname.startsWith('/mood')) return 'mood';
  if (pathname.startsWith('/profile')) return 'profile';
  return null;
}
