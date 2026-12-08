'use client';

import React from 'react';
import { HeroGreeting } from '@/components/shared/HeroGreeting';
import { BabyQuickLogSummary } from '@/components/postpartum/BabyQuickLogSummary';
import { NextNapPredictor } from '@/components/postpartum/NextNapPredictor';
import { MaternalMoodReflection } from '@/components/postpartum/MaternalMoodReflection';
import { NewbornGrowthMilestones } from '@/components/postpartum/NewbornGrowthMilestones';
import { SerenityAudioPlayer } from '@/components/postpartum/SerenityAudioPlayer';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { FeatureTutorial } from '@/components/shared/FeatureTutorial';

export default function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 1. Top Div: Serene Hero Greeting (separate immediate reveal) */}
      <div id="tour-hero-milestone">
        <ScrollReveal immediate>
          <HeroGreeting />
        </ScrollReveal>
      </div>

      {/* 2. Responsive Dashboard Grid (scroll-triggered div-by-div reveal) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <div id="tour-quick-log">
            <ScrollReveal>
              <BabyQuickLogSummary />
            </ScrollReveal>
          </div>
          <div id="tour-nap-predictor">
            <ScrollReveal>
              <NextNapPredictor />
            </ScrollReveal>
          </div>
          <div id="tour-milestones">
            <ScrollReveal>
              <NewbornGrowthMilestones />
            </ScrollReveal>
          </div>
        </div>

        {/* Right Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <div id="tour-mood-quick">
            <ScrollReveal delayMs={60}>
              <MaternalMoodReflection variant="quick" />
            </ScrollReveal>
          </div>
          <div id="tour-serenity-player">
            <ScrollReveal delayMs={100}>
              <SerenityAudioPlayer />
            </ScrollReveal>
          </div>
        </div>
      </div>

      <FeatureTutorial pageKey="dashboard" />
    </div>
  );
}
