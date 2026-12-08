'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User,
  Baby,
  Check,
  ShieldCheck,
  LogOut,
  Sparkles,
  Download,
  FileText,
  Calendar,
  Scale,
  Ruler,
  X,
} from 'lucide-react';
import { useMaterna } from '@/lib/context/MaternaContext';
import { calculatePostpartumAge, getBabyBirthDateBounds, validateBabyBirthDate } from '@/lib/utils';
import { BABY_52_WEEKS } from '@/lib/data/babyMilestones52';
import {
  type UnitSystem,
  weightToLbs,
  lengthToIn,
  weightUnitLabel,
  lengthUnitLabel,
  kgToLbs,
  lbsToKg,
  cmToIn,
  inToCm,
  round1,
} from '@/lib/units';
import { LotusIcon } from '@/components/shared/LotusIcon';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { ModalPortal } from '@/components/shared/ModalPortal';
import { FeatureTutorial } from '@/components/shared/FeatureTutorial';

export default function ProfilePage() {
  const router = useRouter();
  const { profile, isInitialized, updateProfile, addGrowthMeasurement, userEmail, isAuthenticated, signOut } = useMaterna();
  const postData = calculatePostpartumAge(profile.baby_birth_date);

  const [fullNameDraft, setFullNameDraft] = useState<string | null>(null);
  const [babyNameDraft, setBabyNameDraft] = useState<string | null>(null);
  const [birthDateDraft, setBirthDateDraft] = useState<string | null>(null);
  const [birthDateError, setBirthDateError] = useState<string | null>(null);
  const { minDate: minBirthDate, maxDate: maxBirthDate } = isInitialized
    ? getBabyBirthDateBounds()
    : { minDate: undefined, maxDate: undefined };
  const [isSaved, setIsSaved] = useState(false);

  // Birth-date change confirmation + updated growth measurement modal
  const [birthDateModalStep, setBirthDateModalStep] = useState<'confirm' | 'measurements' | null>(null);
  const [measureUnit, setMeasureUnit] = useState<UnitSystem>('metric');
  const [newWeightInput, setNewWeightInput] = useState('');
  const [newLengthInput, setNewLengthInput] = useState('');
  const [measureError, setMeasureError] = useState<string | null>(null);
  const [isUpdatingBirthDate, setIsUpdatingBirthDate] = useState(false);

  const savedBirthDate = profile.baby_birth_date ? profile.baby_birth_date.split('T')[0] : '';
  const fullName = fullNameDraft ?? (profile.full_name || 'Mama');
  const babyName = babyNameDraft ?? (profile.baby_name || 'Baby');
  const babyBirthDate = birthDateDraft ?? savedBirthDate;
  const pendingAgeData = calculatePostpartumAge(babyBirthDate || profile.baby_birth_date);
  const pendingWeek = Math.min(Math.max(pendingAgeData.weeks || 1, 1), 52);
  const pendingWeekRef = BABY_52_WEEKS.find((w) => w.week === pendingWeek) || BABY_52_WEEKS[0];

  // First letter of the mother's name, used for the avatar badge
  const motherInitial = (profile.full_name?.trim()?.[0] ?? 'M').toUpperCase();

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  const handleRerunOnboarding = async () => {
    await updateProfile({ onboarded: false });
    router.push('/onboarding');
  };

  const handleMeasureUnitChange = (next: UnitSystem) => {
    if (next === measureUnit) return;
    const convert = (val: string, fn: (n: number) => number) => {
      const n = parseFloat(val);
      return Number.isFinite(n) && n > 0 ? String(round1(fn(n))) : val;
    };
    if (next === 'metric') {
      setNewWeightInput((prev) => convert(prev, lbsToKg));
      setNewLengthInput((prev) => convert(prev, inToCm));
    } else {
      setNewWeightInput((prev) => convert(prev, kgToLbs));
      setNewLengthInput((prev) => convert(prev, cmToIn));
    }
    setMeasureUnit(next);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const dateValidationError = validateBabyBirthDate(babyBirthDate);
    if (dateValidationError) {
      setBirthDateError(dateValidationError);
      return;
    }
    setBirthDateError(null);

    // If baby's birth date changed, ask for confirmation and new weight/length first
    if (babyBirthDate && babyBirthDate !== savedBirthDate) {
      setMeasureError(null);
      setBirthDateModalStep('confirm');
      return;
    }

    await updateProfile({
      full_name: fullName,
      baby_name: babyName,
      baby_birth_date: babyBirthDate,
    });
    setFullNameDraft(null);
    setBabyNameDraft(null);
    setBirthDateDraft(null);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleProceedToMeasurements = () => {
    setMeasureError(null);
    setNewWeightInput(
      measureUnit === 'metric' ? String(pendingWeekRef.weightKg) : String(pendingWeekRef.weightLbs)
    );
    setNewLengthInput(
      measureUnit === 'metric' ? String(pendingWeekRef.lengthCm) : String(pendingWeekRef.lengthInches)
    );
    setBirthDateModalStep('measurements');
  };

  const handleConfirmBirthDateAndMeasurements = async (e: React.FormEvent) => {
    e.preventDefault();
    const dateValidationError = validateBabyBirthDate(babyBirthDate);
    if (dateValidationError) {
      setMeasureError(dateValidationError);
      return;
    }
    const parsedWeight = parseFloat(newWeightInput);
    const parsedLength = parseFloat(newLengthInput);

    if (!Number.isFinite(parsedWeight) || parsedWeight <= 0 || !Number.isFinite(parsedLength) || parsedLength <= 0) {
      setMeasureError(
        `Please enter valid weight (${weightUnitLabel(measureUnit)}) and length (${lengthUnitLabel(measureUnit)}) values.`
      );
      return;
    }

    const weightLbs = weightToLbs(parsedWeight, measureUnit);
    const lengthIn = lengthToIn(parsedLength, measureUnit);

    if (weightLbs < 2 || weightLbs > 55) {
      setMeasureError(
        measureUnit === 'metric'
          ? 'Please enter a baby weight between 1.0 kg and 25.0 kg.'
          : 'Please enter a baby weight between 2.0 lbs and 55.0 lbs.'
      );
      return;
    }

    if (lengthIn < 12 || lengthIn > 45) {
      setMeasureError(
        measureUnit === 'metric'
          ? 'Please enter a baby length between 30 cm and 115 cm.'
          : 'Please enter a baby length between 12 in and 45 in.'
      );
      return;
    }

    setIsUpdatingBirthDate(true);
    setMeasureError(null);

    await updateProfile({
      full_name: fullName,
      baby_name: babyName,
      baby_birth_date: babyBirthDate,
      baby_weight_lbs: weightLbs,
      baby_length_in: lengthIn,
    });
    await addGrowthMeasurement({
      weight_lbs: weightLbs,
      length_in: lengthIn,
    });

    setIsUpdatingBirthDate(false);
    setBirthDateModalStep(null);
    setFullNameDraft(null);
    setBabyNameDraft(null);
    setBirthDateDraft(null);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Responsive Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column (5 cols): Header, Journey Status & Resources */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          {/* Profile Header Card */}
          <ScrollReveal immediate>
            <section
              className="bg-gradient-to-br from-[#FFE8DE] via-[#FCE4EF] to-white rounded-2xl sm:rounded-[32px] p-4 sm:p-6 border border-[#EFE3EE] shadow-[0_8px_30px_rgba(140,80,120,0.06)] flex items-center gap-3 sm:gap-4 relative overflow-hidden"
            >
            <div
              aria-hidden="true"
              className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#9E4875] to-[#DF6385] text-white flex items-center justify-center font-serif text-xl sm:text-2xl font-bold shadow-md shrink-0 border-2 border-white select-none"
            >
              {motherInitial}
            </div>
            <div>
              <div className="text-[9px] sm:text-[10px] font-bold text-[#8F7292] uppercase tracking-wider flex items-center gap-1">
                <LotusIcon className="w-3.5 h-3.5 text-[#9E4875]" />
                <span>MOTHER SANCTUARY PROFILE</span>
              </div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#2A162B]">{profile.full_name || 'Mama'}</h1>
              <p className="text-[11px] sm:text-xs text-[#7A617D]">
                Mother of {profile.baby_name || 'Baby'} • Week {postData.weeks} Postpartum
              </p>
              {isAuthenticated && userEmail && (
                <p className="text-[9px] sm:text-[10px] font-semibold text-[#9E4875] mt-0.5">
                  Signed in as {userEmail}
                </p>
              )}
            </div>
          </section>
          </ScrollReveal>

          {/* Postpartum Journey Summary */}
          <section
            className="stagger-item bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-6 border border-[#EFE3EE] shadow-[0_8px_30px_rgba(140,80,120,0.05)] space-y-3 sm:space-y-4"
            style={{ '--stagger-index': 1 } as React.CSSProperties}
          >
            <h2 className="font-serif text-base sm:text-lg font-bold text-[#2A162B] flex items-center gap-2">
              <Baby className="w-4 h-4 sm:w-5 sm:h-5 text-[#9E4875]" />
              <span>Fourth Trimester Journey Status</span>
            </h2>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div className="bg-[#FAF4F9] p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#EFE2EE]">
                <span className="text-[9px] sm:text-[10px] font-semibold text-[#8C728C]">Postpartum Age</span>
                <div className="font-serif text-sm sm:text-base font-black text-[#2A162B]">
                  {postData.weeks} Wks, {postData.days} Days
                </div>
                <div className="text-[9px] sm:text-[10px] text-[#9E4875] mt-0.5 font-bold">{postData.totalDays} Total Days</div>
              </div>

              <div className="bg-[#FAF4F9] p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#EFE2EE]">
                <span className="text-[9px] sm:text-[10px] font-semibold text-[#8C728C]">Recovery Stage</span>
                <div className="font-serif text-xs sm:text-sm font-bold text-[#2A162B] leading-tight">
                  {postData.recoveryStage}
                </div>
                <div className="text-[9px] sm:text-[10px] text-[#9E4875] mt-0.5 font-bold">{postData.pelvicFloorStage}</div>
              </div>
            </div>
          </section>

          {/* Account Actions: Onboarding & Sign Out */}
          <section
            className="stagger-item bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-6 border border-[#EFE3EE] shadow-[0_8px_30px_rgba(140,80,120,0.05)] space-y-2.5"
            style={{ '--stagger-index': 2 } as React.CSSProperties}
          >
            <h2 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8F7292] px-1">
              Account Controls
            </h2>
            <button
              type="button"
              onClick={handleRerunOnboarding}
              className="w-full py-2.5 sm:py-3 px-4 rounded-xl sm:rounded-2xl bg-[#FAF4F9] hover:bg-[#F3E7F2] border border-[#EBDDE9] text-[#553658] font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9E4875]" />
              <span>Re-run Onboarding Setup</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl bg-[#FFF0F4] hover:bg-[#FDE0E8] border border-[#F4C2D0] text-[#9E2B4B] font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-2xs cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>{isAuthenticated ? 'Sign Out of Materna' : 'Switch Account'}</span>
            </button>
          </section>
        </div>

        {/* Right Column (7 cols): Edit Profile Form & Data Export */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <section
            id="tour-profile-form"
            className="stagger-item bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#EFE3EE] shadow-[0_8px_30px_rgba(140,80,120,0.05)] space-y-4 sm:space-y-5"
            style={{ '--stagger-index': 3 } as React.CSSProperties}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-base sm:text-lg font-bold text-[#2A162B] flex items-center gap-2">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#9E4875]" />
                <span>Profile &amp; Baby Information</span>
              </h2>
            </div>

            <form onSubmit={handleSave} className="space-y-3.5 sm:space-y-4">
              <div>
                <label className="text-[11px] sm:text-xs font-bold text-[#5D415F] block mb-1">
                  Mother&apos;s Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullNameDraft(e.target.value)}
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] font-medium focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] sm:text-xs font-bold text-[#5D415F] block mb-1">
                  Baby&apos;s Name
                </label>
                <input
                  type="text"
                  value={babyName}
                  onChange={(e) => setBabyNameDraft(e.target.value)}
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] font-medium focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className="text-[11px] sm:text-xs font-bold text-[#5D415F] block mb-1">
                  Baby&apos;s Birth Date
                </label>
                <input
                  type="date"
                  value={babyBirthDate}
                  min={minBirthDate}
                  max={maxBirthDate}
                  onChange={(e) => {
                    setBirthDateDraft(e.target.value);
                    if (birthDateError) setBirthDateError(null);
                  }}
                  className="block w-full min-w-0 max-w-full box-border appearance-none px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] font-medium focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                  required
                />
                {birthDateError && (
                  <p role="alert" className="text-[11px] font-semibold text-[#9E2B4B] bg-[#FFF2F5] border border-[#FAD4DE] px-3 py-2 rounded-xl mt-1.5">
                    {birthDateError}
                  </p>
                )}
                <p className="text-[9px] sm:text-[10px] text-[#8C728C] mt-1">
                  Used to calculate wake windows, growth percentiles, and pelvic floor checkpoints.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSaved}
                className="w-full py-3 sm:py-3.5 rounded-full bg-[#9E4875] hover:bg-[#893861] text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-80 mt-1 sm:mt-2"
              >
                {isSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#FADCE8]" />
                    <span>Profile Saved</span>
                  </>
                ) : (
                  <span>Save Changes</span>
                )}
              </button>
            </form>
          </section>

          {/* Data Privacy, Export & Account Controls */}
          <section
            id="tour-profile-export"
            className="stagger-item bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#EFE3EE] shadow-[0_8px_30px_rgba(140,80,120,0.05)] space-y-3.5 sm:space-y-4"
            style={{ '--stagger-index': 4 } as React.CSSProperties}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-[#2A162B] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#9E4875]" />
                  <span>Data Export &amp; Privacy Controls</span>
                </h2>
                <p className="text-[11px] sm:text-xs text-[#7A617D] mt-0.5">
                  Download a full copy of your baby care logs, growth records, and maternal reflections for your pediatrician or OB/GYN.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-0.5 sm:pt-1">
              <a
                href="/api/user/export?format=pdf"
                download
                className="py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-xl sm:rounded-2xl bg-[#9E4875] hover:bg-[#893861] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FADCE8]" />
                <span>Export Logs (.PDF)</span>
              </a>
              <a
                href="/api/user/export?format=json"
                download
                className="py-2.5 sm:py-3 px-3.5 sm:px-4 rounded-xl sm:rounded-2xl bg-[#FAF4F9] hover:bg-[#F3E7F2] border border-[#EBDDE9] text-[#553658] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9E4875]" />
                <span>Export Full Backup (.JSON)</span>
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* Birth Date Change Confirmation & New Measurements Modal */}
      {birthDateModalStep && (
        <ModalPortal>
          <div
            onClick={() => !isUpdatingBirthDate && setBirthDateModalStep(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-3 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="bg-white rounded-3xl sm:rounded-[32px] max-w-md w-full p-5 sm:p-6 border border-[#ECE0EC] shadow-2xl space-y-4 animate-in zoom-in-95 duration-150"
            >
              {birthDateModalStep === 'confirm' ? (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#F5EAF4] text-[#9E4875] flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#9E4875]">
                          CONFIRM BIRTH DATE CHANGE
                        </div>
                        <h3 className="font-serif font-bold text-lg text-[#2A162B] leading-tight">
                          Update {babyName}&apos;s Birth Date?
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBirthDateModalStep(null)}
                      aria-label="Cancel birth date change"
                      className="w-8 h-8 rounded-full bg-[#FAF4F9] hover:bg-[#F3E7F2] text-[#6B466D] flex items-center justify-center cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="rounded-2xl bg-[#FAF4F9] border border-[#EFE2EE] p-3.5 text-xs text-[#5D4260] space-y-1.5 leading-relaxed">
                    <p>
                      Changing the birth date from{' '}
                      <strong className="text-[#2A162B]">{savedBirthDate || 'Not set'}</strong> to{' '}
                      <strong className="text-[#9E4875]">{babyBirthDate}</strong>{' '}
                      (<strong>Week {pendingWeek}</strong>) will recalculate wake windows, developmental milestones, growth percentiles, and recovery checkpoints.
                    </p>
                    <p className="text-[#7A617D]">
                      Next, we&apos;ll ask for {babyName}&apos;s current weight and length for Week {pendingWeek} so percentiles stay accurate.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setBirthDateModalStep(null)}
                      className="flex-1 py-2.5 rounded-full bg-[#F5EAF3] hover:bg-[#EBDCE9] text-[#5C3E60] font-bold text-xs transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleProceedToMeasurements}
                      className="flex-1 py-2.5 rounded-full bg-[#9E4875] hover:bg-[#863B62] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                    >
                      Yes, Continue
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleConfirmBirthDateAndMeasurements} className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#9E4875]">
                        WEEK {pendingWeek} MEASUREMENTS
                      </div>
                      <h3 className="font-serif font-bold text-lg text-[#2A162B] leading-tight">
                        Enter {babyName}&apos;s Weight &amp; Length
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => !isUpdatingBirthDate && setBirthDateModalStep(null)}
                      aria-label="Close measurements dialog"
                      className="w-8 h-8 rounded-full bg-[#FAF4F9] hover:bg-[#F3E7F2] text-[#6B466D] flex items-center justify-center cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 bg-[#FAF4F9] px-3 py-2 rounded-2xl border border-[#EFE2EE]">
                    <span className="text-[11px] font-medium text-[#7A617D]">
                      Week {pendingWeek} WHO median:{' '}
                      <strong className="text-[#2A162B]">
                        {measureUnit === 'metric'
                          ? `${pendingWeekRef.weightKg} kg · ${pendingWeekRef.lengthCm} cm`
                          : `${pendingWeekRef.weightLbs} lbs · ${pendingWeekRef.lengthInches} in`}
                      </strong>
                    </span>
                    <div className="flex items-center bg-white p-0.5 rounded-full border border-[#EBE0EC] text-[10px] font-semibold shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMeasureUnitChange('metric')}
                        className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                          measureUnit === 'metric' ? 'bg-[#9E4875] text-white' : 'text-[#876888]'
                        }`}
                      >
                        cm / kg
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMeasureUnitChange('imperial')}
                        className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                          measureUnit === 'imperial' ? 'bg-[#9E4875] text-white' : 'text-[#876888]'
                        }`}
                      >
                        in / lbs
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-[#5D415F] flex items-center gap-1 mb-1">
                        <Scale className="w-3.5 h-3.5 text-[#9E4875]" />
                        <span>Weight ({weightUnitLabel(measureUnit)})</span>
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={newWeightInput}
                        onChange={(e) => setNewWeightInput(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] font-semibold focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-[#5D415F] flex items-center gap-1 mb-1">
                        <Ruler className="w-3.5 h-3.5 text-[#9E4875]" />
                        <span>Length ({lengthUnitLabel(measureUnit)})</span>
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={newLengthInput}
                        onChange={(e) => setNewLengthInput(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF5FA] border border-[#ECE0EB] text-xs text-[#2A162B] font-semibold focus:outline-hidden focus:ring-1 focus:ring-[#9E4875]"
                      />
                    </div>
                  </div>

                  {measureError && (
                    <p className="text-[11px] font-semibold text-[#9E2B4B] bg-[#FFF2F5] border border-[#FAD4DE] px-3 py-2 rounded-xl">
                      {measureError}
                    </p>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isUpdatingBirthDate}
                      onClick={() => setBirthDateModalStep('confirm')}
                      className="flex-1 py-2.5 rounded-full bg-[#F5EAF3] hover:bg-[#EBDCE9] text-[#5C3E60] font-bold text-xs transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isUpdatingBirthDate}
                      className="flex-1 py-2.5 rounded-full bg-[#9E4875] hover:bg-[#863B62] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isUpdatingBirthDate ? 'Saving...' : 'Save & Update'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </ModalPortal>
      )}

      <FeatureTutorial pageKey="profile" />
    </div>
  );
}