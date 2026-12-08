'use client';

import React from 'react';
import { HeroGreeting } from '@/components/shared/HeroGreeting';
import { BabyQuickLogSummary } from '@/components/postpartum/BabyQuickLogSummary';
import { NextNapPredictor } from '@/components/postpartum/NextNapPredictor';
import { MaternalMoodReflection } from '@/components/postpartum/MaternalMoodReflection';
import { NewbornGrowthMilestones } from '@/components/postpartum/NewbornGrowthMilestones';
import { SerenityAudioPlayer } from '@/components/postpartum/SerenityAudioPlayer';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

export default function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 1. Top Div: Serene Hero Greeting (separate immediate reveal) */}
      <ScrollReveal immediate>
        <HeroGreeting />
      </ScrollReveal>

      {/* 2. Responsive Dashboard Grid (scroll-triggered div-by-div reveal) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <ScrollReveal>
            <BabyQuickLogSummary />
          </ScrollReveal>
          <ScrollReveal>
            <NextNapPredictor />
          </ScrollReveal>
          <ScrollReveal>
            <NewbornGrowthMilestones />
          </ScrollReveal>
        </div>

        {/* Right Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <ScrollReveal delayMs={60}>
            <MaternalMoodReflection variant="quick" />
          </ScrollReveal>
          <ScrollReveal delayMs={100}>
            <SerenityAudioPlayer />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
