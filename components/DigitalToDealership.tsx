'use client';

import { useCountUp } from '@/hooks/useCountUp';
import { DASHBOARD_DATA } from '@/lib/constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Zap } from 'lucide-react';

export function DigitalToDealership() {
  const metrics = DASHBOARD_DATA.digitalToDealership;
  const conversionRate = useCountUp(Math.round(metrics.conversionRate * 10), 1500) / 10;

  const funnelData = [
    { stage: 'Web Traffic', value: metrics.webTraffic, label: 'Visits' },
    { stage: 'Leads', value: metrics.leadGeneration, label: 'Qualified' },
    { stage: 'Dealership', value: metrics.dealershipVisits, label: 'Visits' },
    { stage: 'Closed Sales', value: metrics.closedSales, label: 'Orders' },
  ];

  const conversionFunnel = [
    { name: 'Web Traffic', value: 450000 },
    { name: 'Leads Generated', value: 12500 },
    { name: 'Dealership Visits', value: 5600 },
    { name: 'Sales Closed', value: 1890 },
  ];

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <Zap className="w-10 h-10 text-secondary" />
            Digital to Dealership Funnel
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Seamless conversion journey from digital engagement to test drives to dealership sales closing.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphic-glow p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Overall Conversion Rate</p>
              <p className="text-6xl font-bold gradient-text">{conversionRate}%</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">From web traffic to closed sales</span>
                <span className="font-semibold">{((metrics.closedSales / metrics.webTraffic) * 100).toFixed(2)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full" style={{ width: '0.4%' }} />
              </div>
            </div>
          </div>

          <div className="glassmorphic-glow p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Closed Sales Value</p>
              <p className="text-5xl font-bold text-primary">${(metrics.closedSales * 49.9).toFixed(0)}M</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Average deal value</span>
                <span className="font-semibold">$49,900</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-gradient-to-r from-secondary to-primary h-2 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Funnel Chart */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Conversion Funnel</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={conversionFunnel} layout="vertical" margin={{ top: 20, right: 30, left: 150, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis type="number" stroke="#999999" />
              <YAxis type="category" dataKey="name" stroke="#999999" width={140} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
                formatter={(value) => value.toLocaleString()}
              />
              <Bar dataKey="value" fill="#00c2f2" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stage Details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glassmorphic p-6 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-primary">01</span>
            </div>
            <h4 className="text-lg font-bold">Web Traffic</h4>
            <p className="text-3xl font-bold text-primary">{(metrics.webTraffic / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">Monthly visitors to digital properties</p>
            <div className="pt-3 border-t border-border text-xs text-muted-foreground">
              Organic search, paid ads, social media
            </div>
          </div>

          <div className="glassmorphic p-6 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-secondary">02</span>
            </div>
            <h4 className="text-lg font-bold">Lead Generation</h4>
            <p className="text-3xl font-bold text-secondary">{(metrics.leadGeneration / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Qualified leads collected</p>
            <div className="pt-3 border-t border-border text-xs text-muted-foreground">
              {((metrics.leadGeneration / metrics.webTraffic) * 100).toFixed(1)}% conversion rate
            </div>
          </div>

          <div className="glassmorphic p-6 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-accent">03</span>
            </div>
            <h4 className="text-lg font-bold">Dealership Visits</h4>
            <p className="text-3xl font-bold text-accent">{(metrics.dealershipVisits / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">In-person showroom visits</p>
            <div className="pt-3 border-t border-border text-xs text-muted-foreground">
              {((metrics.dealershipVisits / metrics.leadGeneration) * 100).toFixed(1)}% show rate
            </div>
          </div>

          <div className="glassmorphic p-6 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl font-bold text-primary">04</span>
            </div>
            <h4 className="text-lg font-bold">Closed Sales</h4>
            <p className="text-3xl font-bold text-primary">{(metrics.closedSales / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground">Completed transactions</p>
            <div className="pt-3 border-t border-border text-xs text-muted-foreground">
              {((metrics.closedSales / metrics.dealershipVisits) * 100).toFixed(1)}% close rate
            </div>
          </div>
        </div>

        {/* Strategy Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphic p-6 space-y-4">
            <h4 className="text-xl font-bold text-primary">Digital Excellence</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">→</span>
                <span>High-performance website optimized for conversions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">→</span>
                <span>Multi-channel paid advertising strategy</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">→</span>
                <span>Personalized email marketing automation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">→</span>
                <span>AI-powered chatbot for instant engagement</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">→</span>
                <span>Video content and 360° vehicle tours</span>
              </li>
            </ul>
          </div>

          <div className="glassmorphic p-6 space-y-4">
            <h4 className="text-xl font-bold text-accent">Dealership Optimization</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Premier experience centers in key markets</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Expert sales consultants and product training</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Advanced test drive route optimization</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Flexible financing and lease programs</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Post-purchase customer success program</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
