'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, TrendingUp, Target } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';

export function InfluencerStrategyTab() {
  const reach = useCountUp(30, 1500);
  const engagement = useCountUp(8, 1500);
  const leads = useCountUp(80, 1500);

  const trustData = [
    { name: 'Online Reviews', value: 72 },
    { name: 'YouTube Reviewers', value: 68 },
    { name: 'Friends / EV Owners', value: 65 },
    { name: 'Traditional Ads', value: 35 },
  ];

  const platformData = [
    { name: 'YouTube', value: 40, color: '#0173f5' },
    { name: 'Instagram', value: 35, color: '#00c2f2' },
    { name: 'LinkedIn', value: 15, color: '#7c3aed' },
    { name: 'X', value: 10, color: '#ec4899' },
  ];

  const funnelData = [
    { stage: 'Aware', value: 40, desc: '40M Potential' },
    { stage: 'Engage', value: 20, desc: '20M Views' },
    { stage: 'Intent', value: 2, desc: '2M Visits' },
  ];

  return (
    <div className="space-y-8">
      {/* Strategic Rationale */}
      <div className="glassmorphic-glow p-6 space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Why Influencer Marketing Is Critical for Falcon EV</h3>
        <p className="text-muted-foreground leading-relaxed">
          70% of EV buyers research online reviews and influencer content before purchasing. Digital reviews and creator content influence over 60% of premium vehicle purchase decisions. Automotive buyers spend 8–12 weeks researching online before visiting a dealership. Influencer credibility now plays a critical role in automotive decision-making.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trustData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(26, 26, 37, 0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="#0173f5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Key Insight</p>
              <p className="font-semibold text-primary">EV buyers trust creators 2× more than traditional ads</p>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {trustData.map((item) => (
                <li key={item.name} className="flex justify-between">
                  <span>{item.name}</span>
                  <span className="font-semibold text-foreground">{item.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 3-Tier Creator Pyramid */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">3-Tier Creator Pyramid</h3>
        <div className="space-y-4">
          {/* Tier 1 */}
          <div className="glassmorphic-glow border-l-4 border-primary p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-primary/20 border border-primary text-primary text-xs font-bold rounded-full">TIER 1</span>
              <h4 className="font-bold text-lg">Automotive Experts</h4>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Followers</p>
                <p className="font-semibold text-foreground">1M+ Followers</p>
              </div>
              <div>
                <p className="text-muted-foreground">Objective</p>
                <p className="font-semibold text-foreground">Credibility & Validation</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Range testing, highway reviews, charging experiments. Tier 1 automotive creators run real 620 km range tests, proving Falcon EV delivers on specs in real-world conditions.
            </p>
          </div>

          {/* Tier 2 */}
          <div className="glassmorphic-glow border-l-4 border-secondary p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-secondary/20 border border-secondary text-secondary text-xs font-bold rounded-full">TIER 2</span>
              <h4 className="font-bold text-lg">Tech & Lifestyle Creators</h4>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Followers</p>
                <p className="font-semibold text-foreground">300K – 1M Followers</p>
              </div>
              <div>
                <p className="text-muted-foreground">Objective</p>
                <p className="font-semibold text-foreground">Lifestyle Positioning</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Smart features, interior tech, sustainability story. Tech & lifestyle influencers showcase AWD capability and sustainability, framing Falcon EV as the natural next step for urban SUV owners.
            </p>
          </div>

          {/* Tier 3 */}
          <div className="glassmorphic-glow border-l-4 border-accent p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-accent/20 border border-accent text-accent text-xs font-bold rounded-full">TIER 3</span>
              <h4 className="font-bold text-lg">Micro Influencers & EV Owners</h4>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Followers</p>
                <p className="font-semibold text-foreground">10K – 300K Followers</p>
              </div>
              <div>
                <p className="text-muted-foreground">Objective</p>
                <p className="font-semibold text-foreground">Authentic Practicality</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Daily commute vlogs, charging experience, real ownership. Micro influencers document daily commutes and road trips, turning abstract specs into relatable real-life experiences that eliminate doubt.
            </p>
          </div>
        </div>
      </div>

      {/* Trust-Building Content Journey */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Trust-Building Content Journey</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { title: 'Range Testing', desc: 'Prove 620 km real-world capability' },
            { title: 'Road Trip Vlogs', desc: 'Address range anxiety with real journeys' },
            { title: 'Tech Feature Reviews', desc: 'Showcase AWD + infotainment tech' },
            { title: 'Ownership Experience', desc: 'Build authentic long-term trust' },
          ].map((item, i) => (
            <div key={i} className="glassmorphic-glow p-4 space-y-2">
              <h4 className="font-bold text-primary">{item.title}</h4>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
              {i < 3 && <div className="text-right text-secondary">→</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Channel Mix */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Channel Mix & Platform Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {platformData.map((item) => (
              <div key={item.name} className="glassmorphic-glow p-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold">{item.name}</h4>
                  <span className="text-primary font-bold">{item.value}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Targets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glassmorphic-glow p-6 space-y-2">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-secondary" />
            <p className="text-sm text-muted-foreground">Campaign Reach</p>
          </div>
          <p className="text-4xl font-bold gradient-text">{reach}M+</p>
        </div>
        <div className="glassmorphic-glow p-6 space-y-2">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-secondary" />
            <p className="text-sm text-muted-foreground">Engagement Rate</p>
          </div>
          <p className="text-4xl font-bold gradient-text">{engagement}%</p>
        </div>
        <div className="glassmorphic-glow p-6 space-y-2">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-secondary" />
            <p className="text-sm text-muted-foreground">Leads Generated</p>
          </div>
          <p className="text-4xl font-bold gradient-text">{leads}K+</p>
        </div>
      </div>

      {/* Funnel */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Projected Funnel Metrics</h3>
        <div className="space-y-3">
          {[
            { stage: 'Awareness Stage', value: 40, desc: '40M potential consumers reached' },
            { stage: 'Consideration Stage', value: 20, desc: '20M content views' },
            { stage: 'Lead Generation', value: 2, desc: '2M website visits' },
          ].map((item, i) => (
            <div key={i} className="glassmorphic-glow p-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold">{item.stage}</h4>
                <span className="text-primary font-bold text-lg">{item.value}M</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  style={{ width: `${(item.value / 40) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Strategic Insight */}
      <div className="glassmorphic-glow border-l-4 border-secondary p-6">
        <h3 className="text-lg font-bold mb-3 gradient-text">Strategic Insight</h3>
        <p className="text-muted-foreground leading-relaxed">
          This approach directly reduces consumer hesitation and accelerates Falcon EV adoption through credibility, community, and real-world proof. Influencer-led storytelling builds trust in 3 stages: Experts validate performance → Creators position as lifestyle upgrade → Real users prove practicality.
        </p>
      </div>
    </div>
  );
}
