'use client';

import { DASHBOARD_DATA } from '@/lib/constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users } from 'lucide-react';

export function InfluencerStrategy() {
  const strategy = DASHBOARD_DATA.influencerStrategy;

  const chartData = strategy.map(tier => ({
    tier: tier.tier,
    reach: tier.reach / 1000000,
    conversions: tier.expectedConversions / 100,
  }));

  const totalBudget = strategy.reduce((sum, tier) => sum + tier.cost, 0);
  const totalReach = strategy.reduce((sum, tier) => sum + tier.reach, 0);
  const totalConversions = strategy.reduce((sum, tier) => sum + tier.expectedConversions, 0);

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <Users className="w-10 h-10 text-accent" />
            Influencer & Creator Strategy
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Multi-tier influencer partnerships spanning mega-celebrities to micro-influencers, maximizing reach and authenticity.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Total Campaign Budget</p>
            <p className="text-4xl font-bold text-primary">${(totalBudget / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-muted-foreground">Strategic investment</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Total Reach</p>
            <p className="text-4xl font-bold text-secondary">{(totalReach / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-muted-foreground">Potential audience</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Expected Conversions</p>
            <p className="text-4xl font-bold text-accent">{(totalConversions / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Qualified leads</p>
          </div>
        </div>

        {/* Strategy Chart */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Influencer Tier Breakdown</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="tier" stroke="#999999" />
              <YAxis yAxisId="left" stroke="#999999" label={{ value: 'Reach (Millions)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#999999" label={{ value: 'Conversions (Hundreds)', angle: 90, position: 'insideRight' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="reach" fill="#0173f5" name="Reach (Millions)" radius={[8, 8, 0, 0]} />
              <Bar yAxisId="right" dataKey="conversions" fill="#00c2f2" name="Expected Conversions (Hundreds)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tier Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {strategy.map((tier, idx) => (
            <div key={idx} className="glassmorphic p-6 space-y-4">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold">{tier.tier} Influencers</h4>
                  <p className="text-sm text-muted-foreground">{tier.reach.toLocaleString()}+ followers</p>
                </div>
                <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full font-semibold">
                  ${(tier.cost / 1000).toFixed(0)}K
                </span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Reach</span>
                  <span className="font-semibold">{(tier.reach / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Conversions</span>
                  <span className="font-semibold text-accent">{tier.expectedConversions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost Per Conversion</span>
                  <span className="font-semibold">${(tier.cost / tier.expectedConversions).toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    {tier.tier === 'Mega' && '5-10 celebrity partnerships, high visibility, premium positioning'}
                    {tier.tier === 'Macro' && '20-30 established creators, strong engagement, niche audiences'}
                    {tier.tier === 'Micro' && '100+ micro-influencers, authentic voices, loyal communities'}
                    {tier.tier === 'Nano' && '500+ nano-influencers, grassroots reach, high conversion rates'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Campaign Focus Areas */}
        <div className="glassmorphic p-6 space-y-4">
          <h3 className="text-xl font-bold text-secondary">Content Pillars</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex gap-3">
              <span className="text-accent font-bold">01</span>
              <div>
                <p className="font-semibold">Performance & Tech</p>
                <p className="text-muted-foreground">Highlight acceleration, autonomy, and innovation</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-accent font-bold">02</span>
              <div>
                <p className="font-semibold">Lifestyle & Experience</p>
                <p className="text-muted-foreground">Showcase ownership experience and community</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-accent font-bold">03</span>
              <div>
                <p className="font-semibold">Sustainability</p>
                <p className="text-muted-foreground">Emphasize environmental responsibility and impact</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-accent font-bold">04</span>
              <div>
                <p className="font-semibold">Accessibility</p>
                <p className="text-muted-foreground">Focus on affordability and value proposition</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
