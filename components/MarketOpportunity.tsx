'use client';

import { useCountUp } from '@/hooks/useCountUp';
import { DASHBOARD_DATA } from '@/lib/constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp } from 'lucide-react';

export function MarketOpportunity() {
  const marketShare = useCountUp(12, 1500);
  
  const chartData = [
    { segment: 'Target Market', value: 850000 },
    { segment: 'TAM', value: 2500000 },
  ];

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <TrendingUp className="w-10 h-10 text-primary" />
            Market Opportunity
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            The global EV market is experiencing unprecedented growth, with premium electric SUVs leading the charge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Market Size Card */}
          <div className="glassmorphic-glow p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Addressable Market</p>
              <p className="text-5xl font-bold text-primary">${(DASHBOARD_DATA.marketOpportunity.totalMarket / 1000000).toFixed(1)}B</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Premium EV Segment</span>
                <span className="font-semibold text-foreground">$2.5T</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </div>

          {/* Target Segment Card */}
          <div className="glassmorphic-glow p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Target Addressable Market</p>
              <p className="text-5xl font-bold text-secondary">${(DASHBOARD_DATA.marketOpportunity.targetSegment / 1000000).toFixed(2)}B</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Premium SUV Segment</span>
                <span className="font-semibold text-foreground">$850M</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-gradient-to-r from-secondary to-accent h-2 rounded-full" style={{ width: '34%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Market Segmentation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="segment" stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
                formatter={(value) => `$${(value / 1000000).toFixed(1)}B`}
              />
              <Bar dataKey="value" fill="#0173f5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Market Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glassmorphic p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Market Share Target</p>
            <p className="text-4xl font-bold text-accent">{marketShare}%</p>
            <p className="text-xs text-muted-foreground">Within 5 years</p>
          </div>
          <div className="glassmorphic p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Unit Sales Goal</p>
            <p className="text-4xl font-bold text-primary">125K</p>
            <p className="text-xs text-muted-foreground">Annual by 2030</p>
          </div>
          <div className="glassmorphic p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Revenue Projection</p>
            <p className="text-4xl font-bold text-secondary">$6.2B</p>
            <p className="text-xs text-muted-foreground">First 5 years</p>
          </div>
        </div>
      </div>
    </section>
  );
}
