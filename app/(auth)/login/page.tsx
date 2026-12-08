'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Mail,
  Lock,
  User,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useMaterna } from '@/lib/context/MaternaContext';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { LotusIcon } from '@/components/shared/LotusIcon';

type AuthMode = 'signin' | 'signup' | 'forgot';

const GENERIC_RESET_SUCCESS =
  'If an account exists for that email, we have sent a password reset link. Please check your inbox.';

const SIGNUP_COOLDOWN_SECONDS = 60;
const SIGNUP_RATE_LIMIT_MSG =
  'Too many verification requests. Please wait a few minutes before trying again or check your spam folder.';
const ALREADY_HAS_ACCOUNT_MSG =
  'You already have an account with this email. Please sign in instead.';

function isExistingAccountError(
  error: { code?: string; message?: string } | null | undefined
): boolean {
  if (!error) return false;
  if (error.code === 'user_already_exists') return true;
  const msg = (error.message || '').toLowerCase();
  return msg.includes('already registered') || msg.includes('already exists');
}

function isSignupRateLimitError(
  error: { status?: number; code?: string; message?: string } | null | undefined
): boolean {
  if (!error) return false;
  if (error.status === 429 || error.code === 'over_email_send_rate_limit') return true;
  const msg = (error.message || '').toLowerCase();
  return (
    msg.includes('over_email_send_rate_limit') ||
    msg.includes('rate limit') ||
    msg.includes('too many requests')
  );
}

function getSignupRedirectUrl(): string {
  const origin = window.location.origin.replace(/\/+$/, '');
  return `${origin}/auth/callback`;
}

function isRateLimitError(error: { status?: number; message?: string } | null | undefined): boolean {
  if (!error) return false;
  if (error.status === 429) return true;
  const msg = (error.message || '').toLowerCase();
  return msg.includes('rate limit') || msg.includes('too many requests') || msg.includes('over_email_send_rate_limit');
}

function getSafeAuthError(
  mode: AuthMode,
  error: { status?: number; message?: string } | null | undefined
): string {
  if (isRateLimitError(error)) {
    return 'Too many attempts. Please wait a moment before trying again.';
  }
  if (mode === 'signin') {
    return 'Invalid email or password. Please try again.';
  }
  if (mode === 'signup') {
    const msg = (error?.message || '').toLowerCase();
    if (msg.includes('password') && (msg.includes('weak') || msg.includes('least') || msg.includes('short'))) {
      return 'Please choose a stronger password with at least 8 characters.';
    }
    return 'Unable to create an account with those details. If you already have an account, try signing in or resetting your password.';
  }
  return 'Unable to process your request right now. Please try again later.';
}

function getCooldownSeconds(attemptCount: number): number {
  if (attemptCount < 3) return 0;
  const schedule = [5, 15, 30, 60];
  return schedule[Math.min(attemptCount - 3, schedule.length - 1)];
}

function LoginFormContent() {
  const { updateProfile } = useMaterna();
  const searchParams = useSearchParams();

  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [queryBannerDismissed, setQueryBannerDismissed] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const [signupCooldown, setSignupCooldown] = useState(0);

  const queryErrorMsg =
    !queryBannerDismissed && searchParams.get('error') === 'auth_callback_failed'
      ? 'Sign-in could not be completed. Your link may have expired—please try again.'
      : null;
  const querySuccessMsg =
    !queryBannerDismissed && searchParams.get('reset') === 'success'
      ? 'Your password has been updated. Please sign in with your new password.'
      : null;

  const displayedError = errorMsg ?? queryErrorMsg;
  const displayedSuccess = successMsg ?? querySuccessMsg;

  // Reset loading state if the user navigates back from OAuth (bfcache) or if a request hangs
  useEffect(() => {
    const handlePageShow = () => setIsLoading(false);
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const timeout = setTimeout(() => {
      setIsLoading(false);
      setErrorMsg('Connection took too long. Please try signing in again.');
    }, 12000);
    return () => clearTimeout(timeout);
  }, [isLoading]);

  // Countdown timer for client-side brute-force cooldown
  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const interval = setInterval(() => {
      setCooldownRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [cooldownRemaining]);

  // Countdown timer for sign-up verification email cooldown
  useEffect(() => {
    if (signupCooldown <= 0) return;
    const interval = setInterval(() => {
      setSignupCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [signupCooldown]);

  const switchMode = (nextMode: AuthMode) => {
    setAuthMode(nextMode);
    setErrorMsg(null);
    setSuccessMsg(null);
    setQueryBannerDismissed(true);
    setPassword('');
    setShowPassword(false);
  };

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setQueryBannerDismissed(true);

    if (!isSupabaseConfigured) {
      setErrorMsg('Authentication service is temporarily unavailable. Please try again later.');
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Authentication service is temporarily unavailable. Please try again later.');
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setErrorMsg('Unable to start Google sign-in. Please try again.');
        setIsLoading(false);
      }
    } catch {
      setErrorMsg('Unable to start Google sign-in. Please try again.');
      setIsLoading(false);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'signup') {
      if (isSubmittingRef.current || isSubmitting || signupCooldown > 0) return;
    } else if (cooldownRemaining > 0) {
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setQueryBannerDismissed(true);

    if (!isSupabaseConfigured) {
      setErrorMsg('Authentication service is temporarily unavailable. Please try again later.');
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Authentication service is temporarily unavailable. Please try again later.');
      return;
    }

    const normalizedEmail = email.trim();

    if (authMode === 'signup' && password.length < 8) {
      setErrorMsg('Please choose a password with at least 8 characters.');
      return;
    }

    setIsLoading(true);

    try {
      if (authMode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

        if (error) {
          const nextAttempts = failedAttempts + 1;
          setFailedAttempts(nextAttempts);
          const waitSecs = getCooldownSeconds(nextAttempts);
          if (waitSecs > 0) {
            setCooldownRemaining(waitSecs);
          }
          setErrorMsg(getSafeAuthError('signin', error));
          setIsLoading(false);
          return;
        }

        setFailedAttempts(0);
        // Full navigation ensures fresh SSR auth cookies are sent cleanly without hanging
        window.location.assign('/');
        return;
      } else if (authMode === 'signup') {
        isSubmittingRef.current = true;
        setIsSubmitting(true);
        try {
          const { data, error } = await supabase.auth.signUp({
            email: normalizedEmail,
            password,
            options: {
              data: {
                full_name: fullName.trim() || 'Mama',
              },
              emailRedirectTo: getSignupRedirectUrl(),
            },
          });

          if (error) {
            if (isSignupRateLimitError(error)) {
              setErrorMsg(SIGNUP_RATE_LIMIT_MSG);
              setSignupCooldown(SIGNUP_COOLDOWN_SECONDS);
            } else if (isExistingAccountError(error)) {
              setErrorMsg(ALREADY_HAS_ACCOUNT_MSG);
            } else {
              setErrorMsg(getSafeAuthError('signup', error));
            }
            setIsLoading(false);
            return;
          }

          // When email confirmation is enabled, Supabase returns a user with an empty
          // identities array instead of an error if the email already has an account.
          if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
            setErrorMsg(ALREADY_HAS_ACCOUNT_MSG);
            setIsLoading(false);
            return;
          }

          if (data.session) {
            await updateProfile({
              id: data.user?.id,
              full_name: fullName.trim() || 'Mama',
            });
            window.location.assign('/onboarding');
            return;
          } else {
            setSignupCooldown(SIGNUP_COOLDOWN_SECONDS);
            setSuccessMsg(
              'Account created! Please check your email inbox (and spam folder) to confirm your address before signing in.'
            );
            setIsLoading(false);
          }
        } finally {
          isSubmittingRef.current = false;
          setIsSubmitting(false);
        }
      } else if (authMode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
          redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
        });

        if (error && isRateLimitError(error)) {
          setErrorMsg(getSafeAuthError('forgot', error));
          setIsLoading(false);
          return;
        }

        // Always return a generic message so account existence cannot be enumerated
        setSuccessMsg(GENERIC_RESET_SUCCESS);
        setIsLoading(false);
      }
    } catch {
      setErrorMsg('An unexpected authentication error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3F7] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md sm:max-w-lg bg-white rounded-[32px] p-6 sm:p-10 border border-[#EFE3EE] shadow-[0_10px_35px_rgba(140,80,120,0.06)] space-y-5 animate-in fade-in zoom-in-95 duration-200">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-14 h-14 rounded-full bg-[#F5EAF4] text-[#7B4C7A] items-center justify-center shadow-xs mx-auto border border-[#EFE1ED]">
            <LotusIcon className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#2A162B] tracking-tight">Materna</h1>
          <p className="text-xs text-[#7A617D] max-w-xs mx-auto">
            {authMode === 'forgot'
              ? 'Enter your email address and we will send you a link to reset your password.'
              : 'Serene Fourth-Trimester Maternal Sanctuary & Newborn Tracking'}
          </p>
        </div>

        {/* Auth Mode Switcher Tabs (hidden in Forgot Password mode) */}
        {authMode !== 'forgot' ? (
          <div className="flex items-center gap-1 bg-[#F5EAF3] p-1 rounded-2xl border border-[#EBE0EC]">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === 'signin'
                  ? 'bg-white text-[#9E4875] shadow-2xs'
                  : 'text-[#785E7A] hover:text-[#2A162B]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === 'signup'
                  ? 'bg-white text-[#9E4875] shadow-2xs'
                  : 'text-[#785E7A] hover:text-[#2A162B]'
              }`}
            >
              Create Account
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => switchMode('signin')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#785E7A] hover:text-[#9E4875] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </button>
        )}

        {/* Error / Success Alerts */}
        {displayedError && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-[#FFF2F5] border border-[#FAD4DE] text-xs text-[#9E2B4B] flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C93B63]" />
            <span className="leading-relaxed">{displayedError}</span>
          </div>
        )}

        {displayedSuccess && (
          <div
            role="status"
            className="p-3.5 rounded-2xl bg-[#F0F9F3] border border-[#CDEBD6] text-xs text-[#23633B] flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2E7D32]" />
            <span className="leading-relaxed">{displayedSuccess}</span>
          </div>
        )}

        {/* Supabase Auth Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-3.5">
          {authMode === 'signup' && (
            <div>
              <label htmlFor="full-name" className="text-xs font-bold text-[#5B3F5D] block mb-1">
                Mother&apos;s First Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#A78FA8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="full-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Sarah"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] placeholder:text-[#A78FA8] focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="email" className="text-xs font-bold text-[#5B3F5D] block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A78FA8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sarah@example.com"
                required
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] placeholder:text-[#A78FA8] focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
              />
            </div>
          </div>

          {authMode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="password" className="text-xs font-bold text-[#5B3F5D]">
                  Password
                </label>
                {authMode === 'signin' && (
                  <button
                    type="button"
                    onClick={() => switchMode('forgot')}
                    className="text-[11px] font-semibold text-[#9E4875] hover:text-[#7D325A] transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#A78FA8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={authMode === 'signup' ? 8 : 6}
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] placeholder:text-[#A78FA8] focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A78FA8] hover:text-[#5B3F5D] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {authMode === 'signup' && (
                <p className="mt-1 text-[10px] text-[#8E7590]">
                  Use at least 8 characters. Passphrases are welcome.
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={
              authMode === 'signup'
                ? isLoading || isSubmitting || signupCooldown > 0
                : isLoading || cooldownRemaining > 0
            }
            className="w-full py-3.5 px-4 rounded-full bg-[#9E4875] hover:bg-[#8B3B64] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            <span>
              {authMode === 'signup'
                ? signupCooldown > 0
                  ? `Wait ${signupCooldown}s before retrying`
                  : isSubmitting || isLoading
                  ? 'Creating Account...'
                  : 'Create Account & Personalize'
                : cooldownRemaining > 0
                ? `Try again in ${cooldownRemaining}s`
                : isLoading
                ? 'Connecting...'
                : authMode === 'signin'
                ? 'Sign In'
                : 'Send Reset Link'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {authMode !== 'forgot' && (
          <>
            <div className="relative flex items-center justify-center py-1">
              <div className="border-t border-[#EFE1ED] w-full"></div>
              <span className="bg-white px-3 text-[10px] uppercase font-bold text-[#A088A1] absolute">
                or continue with
              </span>
            </div>

            {/* Google Sign-In Button */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full py-3 rounded-full bg-white hover:bg-[#FAF5FA] border border-[#E6D6E5] text-[#2A162B] font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-2xs cursor-pointer disabled:opacity-75"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>
          </>
        )}

        {/* Privacy Note */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#937895]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#9E4875]" />
          <span>Encrypted RLS-protected maternal health data</span>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F3F7]" />}>
      <LoginFormContent />
    </Suspense>
  );
}
