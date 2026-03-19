'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Battery, Share2, Users, MapPin, Navigation, Zap, Map } from 'lucide-react';

export function RangeConfidenceTab() {
  const barrierData = [
    { name: 'Range Anxiety', value: 45, color: '#ff4444' },
    { name: 'Charging Infra', value: 32, color: '#ffa500' },
    { name: 'Charging Time', value: 13, color: '#0173f5' },
    { name: 'Vehicle Cost', value: 10, color: '#999999' },
  ];

  const routes = [
    { name: 'Delhi → Jaipur → Delhi', distance: 560, type: 'Full round trip', percent: 90 },
    { name: 'Mumbai → Pune → Mumbai', distance: 300, type: 'Weekend getaway', percent: 48 },
    { name: 'Bangalore → Coorg → Bangalore', distance: 520, type: 'Hill station run', percent: 84 },
  ];

  const tools = [
    { icon: Zap, title: 'Range Calculator', desc: 'Estimate real-world km by speed, AC & terrain profile' },
    { icon: Map, title: 'Charging Map', desc: 'Find nearest fast chargers along any planned route' },
    { icon: Navigation, title: 'Route Planner', desc: 'Optimal charging stops for any inter-city journey' },
    { icon: Activity, title: 'Trip Simulator', desc: 'Full travel time with battery usage and charging breaks' },
  ];

  return (
    <div className="space-y-8">
      {/* The Problem */}
      <div className="glassmorphic-glow border-l-4 border-red-500 p-6 space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Range Anxiety: #1 Psychological Barrier to EV Purchase</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Consumer survey data — share citing each as primary EV purchase barrier
        </p>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barrierData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis type="number" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} width={120} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(26, 26, 37, 0.8)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill="#0173f5" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg mt-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Key Insight:</span> Consumers fear EVs can't handle real trips. Falcon EV's 620 km range is the campaign's entire narrative.
          </p>
        </div>
      </div>

      {/* The Solution */}
      <div className="glassmorphic-glow p-6 space-y-4">
        <h3 className="text-2xl font-bold gradient-text">The Solution: Creator-Led Real-World Range Journeys</h3>
        <p className="text-muted-foreground mb-6">
          Proof Over Claims: Creators complete REAL 620 km trips — live-tracking battery & distance — then followers replicate via test drives.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Activity, label: 'Live Range Tracking' },
            { icon: Battery, label: 'Real-Time Battery Data' },
            { icon: Share2, label: 'Live Social Updates' },
            { icon: Users, label: 'Followers Replicate' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="glassmorphic-glow p-3 text-center space-y-2">
                <Icon className="w-6 h-6 text-secondary mx-auto" />
                <p className="text-xs font-semibold">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Example Routes */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Example Routes — Proving 620 km Real-World Range</h3>
        <div className="space-y-3">
          {routes.map((route, i) => (
            <div key={i} className="glassmorphic-glow p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-foreground">{route.name}</h4>
                  <p className="text-sm text-muted-foreground">{route.type}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{route.distance} km</p>
                  <p className="text-xs text-muted-foreground">✅ Within range</p>
                </div>
              </div>
              <div className="space-y-1">
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${route.percent}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">{route.percent}% of 620 km</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-secondary">Weekend Trips:</span> 250–600 km · Falcon EV's 620 km covers every scenario
          </p>
        </div>
      </div>

      {/* Digital Tools */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Digital Range Confidence Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <div key={i} className="glassmorphic-glow p-6 space-y-3">
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-6 h-6 text-secondary" />
                  <h4 className="font-bold text-lg">{tool.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{tool.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-primary">Available on:</span> Website · App · WhatsApp Bot · Dealership Kiosk
          </p>
        </div>
      </div>

      {/* Range Confidence Narrative */}
      <div className="glassmorphic-glow border-l-4 border-secondary p-6">
        <h3 className="text-lg font-bold mb-3 gradient-text">Range Confidence Narrative</h3>
        <p className="text-muted-foreground leading-relaxed">
          Falcon EV's 620 km certified range covers 100% of typical weekend and inter-city trips (250–600 km). Through creator-led real-world journeys, live battery tracking, and digital confidence tools, we transform the #1 EV purchase barrier into Falcon EV's strongest selling point.
        </p>
      </div>
    </div>
  );
}
