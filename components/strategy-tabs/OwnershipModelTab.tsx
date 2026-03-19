'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Check, AlertCircle, Package, DollarSign } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

export function OwnershipModelTab() {
  const testDrives = useCountUp(50, 1500);
  const unitsSold = useCountUp(4.5, 1500);
  const revenue = useCountUp(120, 1500);
  const marketShare = useCountUp(6, 1500);

  const revenueData = [
    { name: 'Vehicle Chassis', value: 65, color: '#0173f5' },
    { name: 'Battery Subscription', value: 25, color: '#00c2f2' },
    { name: 'Software & Services', value: 10, color: '#7c3aed' },
  ];

  const comparison = [
    {
      claim: 'Affordable EV',
      traditional: '⚠ $35K+ upfront kills demand',
      subscription: '✓ Monthly sub → $8K lower sticker price',
    },
    {
      claim: 'Battery lasts 8 years',
      traditional: '⚠ Degrades 20% by year 4',
      subscription: '✓ Manufacturer maintains battery, not buyer',
    },
    {
      claim: 'Resale value stable',
      traditional: '⚠ Battery condition tanks resale price',
      subscription: '✓ Orion buys back battery, not buyer problem',
    },
    {
      claim: 'Tech stays current',
      traditional: '⚠ Locked in 2024 battery specs',
      subscription: '✓ Upgrade to next-gen battery as released',
    },
    {
      claim: 'Lower running costs',
      traditional: '⚠ Replacement battery = $12K shock',
      subscription: '✓ Subscription fee = predictable monthly cost',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Battery Subscription Strategy */}
      <div className="glassmorphic-glow p-6 space-y-4">
        <h3 className="text-2xl font-bold gradient-text">How the Subscription Model Accelerates EV Adoption</h3>
        <p className="text-muted-foreground mb-6">
          <span className="font-semibold text-secondary">NIO Proof Point:</span> BaaS (Battery-as-a-Service) model cut upfront cost by ~25% and accelerated adoption. Renault, Tesla, Hyundai have followed. Falcon EV should too.
        </p>
      </div>

      {/* Falcon Flywheel */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Falcon Flywheel</h3>
        <div className="glassmorphic-glow p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { num: '1', icon: '💰', label: 'Lower Upfront Cost', color: 'primary' },
              { num: '2', icon: '👥', label: 'More Buyers Enter', color: 'secondary' },
              { num: '3', icon: '📡', label: 'Battery Data Collected', color: 'accent' },
              { num: '4', icon: '⚡', label: 'Tech Upgrades', color: 'primary' },
              { num: '5', icon: '🔄', label: 'Recurring Revenue', color: 'secondary' },
            ].map((step, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="flex justify-center mb-2">
                  <span className="text-3xl">{step.icon}</span>
                </div>
                <p className="font-bold text-sm">{step.label}</p>
                {i < 4 && <div className="text-secondary text-xl">↓</div>}
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-secondary/10 border border-secondary/20 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-secondary">Flywheel Effect:</span> Lower entry price → more adopters → more battery data → better tech → lower cost again. Each cycle reinforces adoption.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Traditional Purchase vs Battery Subscription — Myth Busting</h3>
        <div className="space-y-3">
          {comparison.map((row, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="glassmorphic-glow p-4 flex items-center">
                <p className="font-semibold text-foreground">{row.claim}</p>
              </div>
              <div className="glassmorphic-glow p-4 bg-red-500/5 border-l-4 border-red-500 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{row.traditional}</p>
              </div>
              <div className="glassmorphic-glow p-4 bg-green-500/5 border-l-4 border-green-500 flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{row.subscription}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Waterfall */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Every Falcon EV Sale = Multiple Revenue Streams</h3>
        <p className="text-sm text-muted-foreground mb-4">6-Month Launch · Battery Subscription Model active</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphic-glow p-6">
            <h4 className="font-bold mb-4">FALCON EV VEHICLE SALE</h4>
            <p className="text-2xl font-bold gradient-text mb-6">$28K–$40K</p>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">65% Vehicle Chassis Sale</span>
                  <span className="text-primary font-bold">$18K–$26K</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="h-full bg-primary rounded-full" style={{ width: '65%' }} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">25% Battery Subscription</span>
                  <span className="text-secondary font-bold">$80–$120/mo</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '25%' }} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">10% Software & Services</span>
                  <span className="text-accent font-bold">$200–$500/yr</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="h-full bg-accent rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {revenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Impact Snapshot */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">6-Month Launch Impact Snapshot</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glassmorphic-glow p-6 space-y-3">
            <div className="flex items-center gap-3 mb-4">
              <Package className="w-6 h-6 text-secondary" />
              <h4 className="font-semibold">Test Drive Bookings</h4>
            </div>
            <p className="text-4xl font-bold gradient-text">{testDrives}K</p>
          </div>

          <div className="glassmorphic-glow p-6 space-y-3">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-secondary" />
              <h4 className="font-semibold">Units Sold</h4>
            </div>
            <p className="text-4xl font-bold gradient-text">{unitsSold.toFixed(1)}K</p>
          </div>

          <div className="glassmorphic-glow p-6 space-y-3 border-l-4 border-green-500">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-6 h-6 text-green-500" />
              <h4 className="font-semibold">Revenue Generated</h4>
            </div>
            <p className="text-4xl font-bold gradient-text">${revenue}M+</p>
          </div>

          <div className="glassmorphic-glow p-6 space-y-3">
            <div className="flex items-center gap-3 mb-4">
              <TrendingDown className="w-6 h-6 text-secondary" />
              <h4 className="font-semibold">Market Share Captured</h4>
            </div>
            <p className="text-4xl font-bold gradient-text">{marketShare}–8%</p>
          </div>
        </div>
      </div>

      {/* Strategic Insight */}
      <div className="glassmorphic-glow border-l-4 border-secondary p-6">
        <h3 className="text-lg font-bold mb-3 gradient-text">Strategic Insight</h3>
        <p className="text-muted-foreground leading-relaxed">
          The Battery-as-a-Service (BaaS) subscription model dramatically lowers the barrier to Falcon EV ownership by reducing upfront costs while creating predictable recurring revenue streams. This flywheel effect — lower prices → higher adoption → better battery data → improved tech → sustained competitive advantage — is the key to market penetration in the premium EV SUV segment.
        </p>
      </div>
    </div>
  );
}
