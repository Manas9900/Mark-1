'use client';

import { Play, Calculator, Calendar, Building2, Car, Activity } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

export function TestDriveCampaignTab() {
  const reach = useCountUp(40, 1500);
  const views = useCountUp(20, 1500);
  const visits = useCountUp(2, 1500);
  const leads = useCountUp(120, 1500);
  const testdrives = useCountUp(50, 1500);
  const dealership = useCountUp(35, 1500);

  return (
    <div className="space-y-8">
      {/* Campaign Concept Hero */}
      <div className="glassmorphic-glow p-8 space-y-4 border-l-4 border-primary">
        <div className="space-y-2">
          <h3 className="text-4xl font-bold gradient-text">#FALCON620CHALLENGE</h3>
          <p className="text-xl text-secondary font-semibold">Prove It. Don't Just Claim It.</p>
        </div>
        <p className="text-muted-foreground text-lg">
          Transforming the #1 EV barrier into a confidence-building experiential campaign targeting 50,000 test-drive bookings at launch
        </p>
        <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg text-center">
          <p className="text-xs text-muted-foreground mb-2">Target Test Drives</p>
          <p className="text-4xl font-bold gradient-text">50K</p>
        </div>
      </div>

      {/* Campaign Conversion Funnel */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Campaign Conversion Funnel</h3>
        <div className="space-y-3">
          <FunnelLevel
            level={1}
            label="Campaign Reach"
            value={reach}
            unit="M"
            desc="Influencer + paid social"
            width="100%"
          />
          <FunnelLevel
            level={2}
            label="Content Views"
            value={views}
            unit="M"
            desc="YouTube + Instagram + X"
            width="80%"
          />
          <FunnelLevel
            level={3}
            label="Website Visits"
            value={visits}
            unit="M"
            desc="Landing + booking page"
            width="50%"
          />
          <FunnelLevel
            level={4}
            label="Qualified Leads"
            value={leads}
            unit="K"
            desc="Form fills + inquiries"
            width="30%"
          />
          <FunnelLevel
            level={5}
            label="Test-Drive Bookings"
            value={testdrives}
            unit="K"
            desc="Ready to convert"
            width="20%"
            highlight={true}
          />
          <FunnelLevel
            level={6}
            label="Dealership Visits"
            value={dealership}
            unit="K"
            desc="In-showroom conversions"
            width="15%"
          />
        </div>
      </div>

      {/* Conversion Benchmarks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glassmorphic-glow p-6 space-y-3">
          <h4 className="font-bold text-lg">Site → Booking Rate</h4>
          <p className="text-3xl font-bold gradient-text">2–4%</p>
          <p className="text-sm text-muted-foreground">
            With 2M website visits, 50K bookings is well within reach
          </p>
        </div>
        <div className="glassmorphic-glow p-6 space-y-3">
          <h4 className="font-bold text-lg">Influencer Engagement Rate</h4>
          <p className="text-3xl font-bold gradient-text">6–9%</p>
          <p className="text-sm text-muted-foreground">
            2× industry average for automotive
          </p>
        </div>
      </div>

      {/* Test-Drive Booking Journey */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Test-Drive Booking Journey</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[
            { icon: Play, label: 'Watch Content', num: 1 },
            { icon: Calculator, label: 'Use Digital Tool', num: 2 },
            { icon: Calendar, label: 'Book Online', num: 3 },
            { icon: Building2, label: 'Visit Dealer', num: 4 },
            { icon: Car, label: 'Test Drive', num: 5 },
          ].map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="glassmorphic-glow p-4 text-center space-y-3">
                <div className="flex justify-center">
                  <Icon className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="font-semibold text-sm">{step.label}</h4>
                <div className="text-xs text-muted-foreground">Step {step.num}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Viral UGC Growth Loop */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">#Falcon620Challenge — Viral UGC Loop</h3>
        <div className="glassmorphic-glow p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="text-4xl font-bold text-primary">1</div>
              <h4 className="font-bold">Influencer Road Trip Content</h4>
              <p className="text-sm text-muted-foreground">Creator-led 620km journey showcases real capability</p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl font-bold text-secondary">2</div>
              <h4 className="font-bold">Audience Engagement</h4>
              <p className="text-sm text-muted-foreground">Viewers engage with comments, shares, and questions</p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl font-bold text-accent">3</div>
              <h4 className="font-bold">User Generated Content</h4>
              <p className="text-sm text-muted-foreground">Followers create their own journey videos</p>
            </div>
          </div>
          <div className="border-t border-border mt-6 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="text-4xl font-bold text-primary">4</div>
              <h4 className="font-bold">Social Sharing</h4>
              <p className="text-sm text-muted-foreground">UGC spreads organically across platforms</p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl font-bold text-secondary">5</div>
              <h4 className="font-bold">Organic Reach Expansion</h4>
              <p className="text-sm text-muted-foreground">Cycle repeats with exponential reach growth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Expected Campaign Impact */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Expected Campaign Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glassmorphic-glow p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Campaign Reach</p>
            <p className="text-3xl font-bold gradient-text">40M+</p>
          </div>
          <div className="glassmorphic-glow p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Content Views</p>
            <p className="text-3xl font-bold gradient-text">20M+</p>
          </div>
          <div className="glassmorphic-glow p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Website Visits</p>
            <p className="text-3xl font-bold gradient-text">2M</p>
          </div>
          <div className="glassmorphic-glow p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Qualified Leads</p>
            <p className="text-3xl font-bold gradient-text">120K</p>
          </div>
          <div className="glassmorphic-glow p-4 space-y-2 border-l-4 border-green-500">
            <p className="text-sm text-muted-foreground">Test-Drive Bookings</p>
            <p className="text-3xl font-bold gradient-text">50K</p>
          </div>
          <div className="glassmorphic-glow p-4 space-y-2">
            <p className="text-sm text-muted-foreground">Dealership Visits</p>
            <p className="text-3xl font-bold gradient-text">35K</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FunnelLevel({
  level,
  label,
  value,
  unit,
  desc,
  width,
  highlight = false,
}: {
  level: number;
  label: string;
  value: number;
  unit: string;
  desc: string;
  width: string;
  highlight?: boolean;
}) {
  return (
    <div className={`transition-all duration-300 ${highlight ? 'ring-2 ring-green-500' : ''}`}>
      <div className="glassmorphic-glow p-4 space-y-2">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-semibold">{label}</h4>
          <span className="font-bold gradient-text text-lg">
            {value}{unit}
          </span>
        </div>
        <div className="overflow-hidden rounded-full bg-muted h-3">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-700"
            style={{ width }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">{desc}</p>
      </div>
    </div>
  );
}
