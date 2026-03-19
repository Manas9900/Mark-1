'use client';

import { DASHBOARD_DATA } from '@/lib/constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { CreditCard } from 'lucide-react';

export function OwnershipModel() {
  const ownership = DASHBOARD_DATA.ownershipModel;

  const chartData = [
    { name: 'Outright Purchase', value: ownership.outright },
    { name: 'Lease', value: ownership.lease },
    { name: 'Financing', value: ownership.financing },
  ];

  const COLORS = ['#0173f5', '#00c2f2', '#00e0ff'];

  const ownershipDetails = [
    {
      name: 'Outright Purchase',
      percentage: ownership.outright,
      description: 'Full ownership with all benefits and responsibilities',
      features: [
        'Complete vehicle ownership',
        'Unlimited mileage',
        'Customization freedom',
        'Long-term value retention',
        'Tax incentives available',
      ],
      targetAudience: 'Wealthy enthusiasts, collectors, corporate fleets',
    },
    {
      name: 'Financing',
      percentage: ownership.financing,
      description: 'Flexible payment plans with ownership at end of term',
      features: [
        '3-6 year flexible terms',
        'Competitive APR rates',
        'Built-in warranty coverage',
        'Predictable monthly payments',
        'Trade-in options available',
      ],
      targetAudience: 'Mainstream buyers, families, professionals',
    },
    {
      name: 'Lease Programs',
      percentage: ownership.lease,
      description: 'Low-cost access with minimal long-term commitment',
      features: [
        '3-4 year lease terms',
        'Maintenance included',
        'Wear-and-tear coverage',
        'New model upgrades',
        'Lower monthly payments',
      ],
      targetAudience: 'Early adopters, corporate lessees, tech enthusiasts',
    },
  ];

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <CreditCard className="w-10 h-10 text-accent" />
            Ownership Models
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Flexible ownership options to accommodate diverse customer preferences and financial situations.
          </p>
        </div>

        {/* Pie Chart */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Customer Ownership Distribution</h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
                formatter={(value) => `${value}%`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Ownership Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ownershipDetails.map((option, idx) => (
            <div key={idx} className="glassmorphic p-6 space-y-6">
              <div className="space-y-2">
                <h4 className="text-xl font-bold">{option.name}</h4>
                <p className="text-3xl font-bold" style={{ color: COLORS[idx] }}>
                  {option.percentage}%
                </p>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </div>

              <div className="space-y-3">
                <h5 className="font-semibold text-sm text-accent">Key Features</h5>
                <ul className="space-y-2 text-xs">
                  {option.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <span className="text-accent font-bold">✓</span>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Target Audience:</span> {option.targetAudience}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Examples */}
        <div className="glassmorphic p-8 space-y-6">
          <h3 className="text-2xl font-bold">Sample Payment Plans</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Purchase */}
            <div className="border border-border rounded-lg p-6 space-y-4">
              <h4 className="font-bold text-lg">Outright Purchase</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vehicle Price</span>
                  <span className="font-semibold">$49,900</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Federal Tax Credit</span>
                  <span className="font-semibold text-accent">-$7,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Incentive Programs</span>
                  <span className="font-semibold text-accent">-$2,000</span>
                </div>
                <div className="pt-3 border-t border-border flex justify-between">
                  <span className="text-foreground font-bold">Net Cost</span>
                  <span className="font-bold text-primary">$40,400</span>
                </div>
              </div>
              <button className="w-full py-2 bg-primary/20 text-primary rounded hover:bg-primary/30 transition-colors text-sm font-semibold">
                Learn More
              </button>
            </div>

            {/* Financing */}
            <div className="border border-border rounded-lg p-6 space-y-4 bg-primary/5">
              <h4 className="font-bold text-lg">Financing (60 mo)</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vehicle Price</span>
                  <span className="font-semibold">$49,900</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Payment</span>
                  <span className="font-semibold text-secondary">$799</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Interest Rate</span>
                  <span className="font-semibold">6.9%</span>
                </div>
                <div className="pt-3 border-t border-border flex justify-between">
                  <span className="text-foreground font-bold">Total Interest</span>
                  <span className="font-bold text-primary">$7,240</span>
                </div>
              </div>
              <button className="w-full py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity text-sm font-semibold">
                Get Pre-Approved
              </button>
            </div>

            {/* Lease */}
            <div className="border border-border rounded-lg p-6 space-y-4">
              <h4 className="font-bold text-lg">Lease (36 mo)</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Payment</span>
                  <span className="font-semibold text-accent">$449</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Maintenance</span>
                  <span className="font-semibold text-accent">Included</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mileage Limit</span>
                  <span className="font-semibold">12k/year</span>
                </div>
                <div className="pt-3 border-t border-border flex justify-between">
                  <span className="text-foreground font-bold">Total Lease Cost</span>
                  <span className="font-bold text-accent">$16,164</span>
                </div>
              </div>
              <button className="w-full py-2 bg-accent/20 text-accent rounded hover:bg-accent/30 transition-colors text-sm font-semibold">
                Explore Lease
              </button>
            </div>
          </div>
        </div>

        {/* Why Falcon EV */}
        <div className="glassmorphic p-6 space-y-4">
          <h3 className="text-xl font-bold text-secondary">Why Choose Falcon EV Ownership?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex gap-3">
              <span className="text-accent font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold">Best-in-class pricing</p>
                <p className="text-muted-foreground">Most affordable premium EV available</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-accent font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold">Flexible terms</p>
                <p className="text-muted-foreground">Options for every financial situation</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-accent font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold">Included warranty</p>
                <p className="text-muted-foreground">8 years / 120k miles on battery</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-accent font-bold text-lg">✓</span>
              <div>
                <p className="font-semibold">Premium support</p>
                <p className="text-muted-foreground">Concierge service and priority service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
