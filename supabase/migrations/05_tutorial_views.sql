-- Materna: Per-user interactive tutorial progress & opt-out preference
-- Safe to re-run (idempotent). Inherits existing RLS policies on public.profiles.

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS tutorial_views JSONB NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS tutorials_disabled BOOLEAN NOT NULL DEFAULT FALSE;

-- Ensure tutorial_views is always a JSON object (e.g. {"dashboard": 1, "recovery": 2})
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'profiles_tutorial_views_is_object'
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_tutorial_views_is_object
      CHECK (jsonb_typeof(tutorial_views) = 'object');
  END IF;
END $$;
