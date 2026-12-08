'use client';

import React from 'react';
import { Clock, Utensils, Sparkles, HeartPulse, ShieldCheck, X } from 'lucide-react';
import { ModalPortal } from '@/components/shared/ModalPortal';
import {
  getMealWhoStandardNote,
  type MovementGuide,
  type MealRecipe,
} from '@/lib/data/recoveryGuides';

export type RecoveryHoverPayload =
  | {
      kind: 'movement';
      title: string;
      subtitle: string;
      duration: string;
      reps: string;
      guide: MovementGuide;
    }
  | {
      kind: 'meal';
      title: string;
      note: string;
      source?: string;
      recipe: MealRecipe;
    };

interface RecoveryHoverCardProps {
  payload: RecoveryHoverPayload | null;
  anchorRect: DOMRect | null;
  isPinned: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

const POPOVER_WIDTH = 368;
const VIEWPORT_MARGIN = 16;

function computePopoverStyle(anchorRect: DOMRect | null): React.CSSProperties {
  if (!anchorRect || typeof window === 'undefined') {
    return {};
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(POPOVER_WIDTH, vw - VIEWPORT_MARGIN * 2);
  const estimatedHeight = Math.min(520, vh - VIEWPORT_MARGIN * 2);

  // Prefer left side (right-column cards have open space on the left on desktop)
  let left: number;
  if (anchorRect.left >= width + VIEWPORT_MARGIN + 12) {
    left = anchorRect.left - width - 14;
  } else if (vw - anchorRect.right >= width + VIEWPORT_MARGIN + 12) {
    left = anchorRect.right + 14;
  } else {
    left = Math.max(VIEWPORT_MARGIN, (vw - width) / 2);
  }

  // Align near anchor top, clamped inside viewport
  const idealTop = anchorRect.top - 12;
  const maxTop = Math.max(VIEWPORT_MARGIN, vh - estimatedHeight - VIEWPORT_MARGIN);
  const top = Math.min(Math.max(VIEWPORT_MARGIN, idealTop), maxTop);

  return {
    position: 'fixed',
    top,
    left,
    width,
    maxHeight: vh - VIEWPORT_MARGIN * 2,
  };
}

export function RecoveryHoverCard({
  payload,
  anchorRect,
  isPinned,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: RecoveryHoverCardProps) {
  if (!payload) return null;

  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 1024;
  const useModalLayout = isPinned && isNarrow;

  const cardContent = (
    <div
      role="dialog"
      aria-label={payload.title}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={(e) => e.stopPropagation()}
      style={useModalLayout ? undefined : computePopoverStyle(anchorRect)}
      className={`bg-white rounded-3xl border border-[#EBDCE9] shadow-[0_20px_50px_rgba(64,24,52,0.18)] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150 ${
        useModalLayout ? 'w-full max-w-md max-h-[85vh]' : 'z-50'
      }`}
    >
      {payload.kind === 'movement' ? (
        <>
          <div className="relative w-full h-44 bg-[#FAF4F9] shrink-0 overflow-hidden border-b border-[#F2E6F0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={payload.guide.image}
              alt={payload.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
              <span className="text-[10px] font-bold bg-white/95 text-[#9E4875] px-2.5 py-0.5 rounded-full border border-[#EFE0ED] shadow-2xs flex items-center gap-1">
                <HeartPulse className="w-3 h-3" />
                {payload.duration}
              </span>
              <span className="text-[10px] font-bold bg-[#2A162B]/80 text-white px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                {payload.reps}
              </span>
            </div>
            {isPinned && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close movement guide"
                className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 hover:bg-white text-[#5D3F60] flex items-center justify-center shadow-xs cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="p-4 space-y-3 overflow-y-auto">
            <div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-[#9E4875]">
                HOW TO DO THIS MOVEMENT
              </div>
              <h3 className="font-serif text-base font-bold text-[#2A162B] leading-snug mt-0.5">
                {payload.title}
              </h3>
            </div>

            <ol className="space-y-2">
              {payload.guide.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-2.5 text-[11px] text-[#553B58] leading-relaxed">
                  <span className="w-4.5 h-4.5 rounded-full bg-[#F5EAF4] text-[#9E4875] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="rounded-2xl bg-[#FAF4F9] border border-[#EFE2EE] p-2.5 flex items-start gap-2 text-[10px] text-[#735475] leading-relaxed">
              <Sparkles className="w-3.5 h-3.5 text-[#9E4875] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#2A162B]">Form Cue:</strong> {payload.guide.tip}
              </span>
            </div>

            <div className="rounded-2xl bg-[#F3F9F5] border border-[#D4EAD9] p-2.5 space-y-1 text-[10px] text-[#28593A] leading-relaxed">
              <div className="font-bold flex items-center gap-1.5 text-[#1F4B2F]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D4A] shrink-0" />
                <span>{payload.guide.whoAlignment}</span>
              </div>
              <p className="text-[#356647]">{payload.guide.safetyNote}</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="px-4 pt-4 pb-3 bg-gradient-to-br from-[#FFF4EE] via-[#FCF0F7] to-white border-b border-[#F2E6F0] shrink-0">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="text-[9px] font-bold uppercase tracking-wider text-[#9E4875] flex items-center gap-1">
                  <Utensils className="w-3 h-3" />
                  <span>SIMPLE POSTPARTUM RECIPE</span>
                </div>
                <h3 className="font-serif text-base font-bold text-[#2A162B] leading-snug">
                  {payload.title}
                </h3>
              </div>
              {isPinned && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close recipe"
                  className="w-7 h-7 rounded-full bg-white hover:bg-[#FAF4F9] text-[#5D3F60] border border-[#EFE2EE] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] font-bold bg-white text-[#9E4875] px-2.5 py-0.5 rounded-full border border-[#EFE0ED] inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {payload.recipe.prepTime}
              </span>
              <span className="text-[10px] font-semibold bg-white text-[#7A617D] px-2.5 py-0.5 rounded-full border border-[#EFE0ED]">
                {payload.recipe.servings}
              </span>
            </div>
          </div>

          <div className="p-4 space-y-3.5 overflow-y-auto">
            <div className="rounded-2xl bg-[#FAF4F9] border border-[#EFE2EE] p-3 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8F6B91]">
                Ingredients
              </div>
              <ul className="space-y-1">
                {payload.recipe.ingredients.map((item, index) => (
                  <li key={index} className="text-[11px] text-[#4C334F] flex items-start gap-2 leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C07498] shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8F6B91]">
                How to Make It
              </div>
              <ol className="space-y-2">
                {payload.recipe.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-[11px] text-[#553B58] leading-relaxed">
                    <span className="w-4.5 h-4.5 rounded-full bg-[#FFF3EC] text-[#A65431] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-[#F3F9F5] border border-[#D4EAD9] p-2.5 flex items-start gap-2 text-[10px] text-[#28593A] leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D4A] shrink-0 mt-0.5" />
              <span>{payload.recipe.whoAlignment ?? getMealWhoStandardNote(payload.title)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <ModalPortal>
      {useModalLayout ? (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-3"
        >
          {cardContent}
        </div>
      ) : (
        cardContent
      )}
    </ModalPortal>
  );
}
