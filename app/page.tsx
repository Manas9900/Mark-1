'use client';

import { HeroHeader } from '@/components/HeroHeader';
import { MarketOpportunity } from '@/components/MarketOpportunity';
import { CompetitiveLandscape } from '@/components/CompetitiveLandscape';
import { InfluencerStrategy } from '@/components/InfluencerStrategy';
import { TestDriveCampaign } from '@/components/TestDriveCampaign';
import { DigitalToDealership } from '@/components/DigitalToDealership';
import { OwnershipModel } from '@/components/OwnershipModel';
import { TargetSegment } from '@/components/TargetSegment';
import { ViewTeam } from '@/components/ViewTeam';

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden dark">
      {/* Top gradient bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent z-50" />

      {/* Team View Button */}
      <ViewTeam />

      {/* Page sections */}
      <HeroHeader />
      <MarketOpportunity />
      <CompetitiveLandscape />
      <InfluencerStrategy />
      <TestDriveCampaign />
      <DigitalToDealership />
      <OwnershipModel />
      <TargetSegment />

      {/* Footer */}
      <footer className="relative py-12 px-4 bg-background border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h3 className="font-bold text-lg text-foreground">Project Falcon EV</h3>
              <p className="text-sm text-muted-foreground">Redefining electric vehicle accessibility and innovation.</p>
            </div>

            <div className="border-t border-border pt-6 space-y-3">
              <p className="text-lg font-bold gradient-text">Mark-1: Ready to Conquer</p>
              <p className="text-sm text-muted-foreground">
                &copy; 2025 Project Falcon. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground">Made by Manas</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
