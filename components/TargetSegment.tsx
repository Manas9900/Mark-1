'use client';

import { DASHBOARD_DATA } from '@/lib/constants';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Target } from 'lucide-react';

export function TargetSegment() {
  const segments = DASHBOARD_DATA.targetSegments;
  const totalMarketSize = segments.reduce((sum, seg) => sum + seg.size, 0);
  const totalAdoption = segments.reduce((sum, seg) => sum + seg.adoptionRate * (seg.size / totalMarketSize), 0);

  // Radar chart data
  const radarData = segments.map(seg => ({
    name: seg.name,
    marketSize: seg.size / 1000,
    adoptionRate: seg.adoptionRate,
    avgIncome: seg.avgIncome / 10000,
  }));

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <Target className="w-10 h-10 text-primary" />
            Target Customer Segments
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Four distinct customer personas representing diverse demographics, incomes, and adoption patterns.
          </p>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Total Target Market</p>
            <p className="text-4xl font-bold text-primary">{(totalMarketSize / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-muted-foreground">Addressable customers</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Avg Adoption Rate</p>
            <p className="text-4xl font-bold text-secondary">{totalAdoption.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground">EV market penetration</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Avg Income Level</p>
            <p className="text-4xl font-bold text-accent">$113K</p>
            <p className="text-xs text-muted-foreground">Median annual income</p>
          </div>
        </div>

        {/* Segment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {segments.map((segment, idx) => {
            const marketPercentage = ((segment.size / totalMarketSize) * 100).toFixed(1);
            const priorityColor = 
              segment.priority === 'P0' ? 'text-primary bg-primary/10' :
              segment.priority === 'P1' ? 'text-secondary bg-secondary/10' :
              'text-accent bg-accent/10';

            return (
              <div key={idx} className="glassmorphic p-6 space-y-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold">{segment.name}</h4>
                    <p className="text-sm text-muted-foreground">Primary demographic focus</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${priorityColor}`}>
                    {segment.priority}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Market Size</span>
                      <span className="font-semibold">{(segment.size / 1000).toFixed(0)}K ({marketPercentage}%)</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                        style={{ width: `${(segment.size / 450000) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Adoption Rate</span>
                      <span className="font-semibold text-accent">{segment.adoptionRate}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-secondary to-accent h-2 rounded-full"
                        style={{ width: `${segment.adoptionRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="bg-muted/50 p-3 rounded">
                      <p className="text-xs text-muted-foreground">Avg Income</p>
                      <p className="font-bold text-foreground">${(segment.avgIncome / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="bg-muted/50 p-3 rounded">
                      <p className="text-xs text-muted-foreground">Potential Sales</p>
                      <p className="font-bold text-accent">{Math.round(segment.size * segment.adoptionRate / 100 / 1000)}K</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border space-y-2 text-xs">
                  <p className="font-semibold text-foreground">Key Characteristics</p>
                  <ul className="space-y-1 text-muted-foreground">
                    {segment.name === 'Tech Enthusiasts' && (
                      <>
                        <li>• Early adopters of new technology</li>
                        <li>• High interest in AI and automation</li>
                        <li>• Active in tech communities</li>
                      </>
                    )}
                    {segment.name === 'Eco-Conscious' && (
                      <>
                        <li>• Prioritize environmental impact</li>
                        <li>• Support sustainable brands</li>
                        <li>• Value transparency and ethics</li>
                      </>
                    )}
                    {segment.name === 'Luxury Seekers' && (
                      <>
                        <li>• Premium product preference</li>
                        <li>• Status-conscious buyers</li>
                        <li>• High discretionary income</li>
                      </>
                    )}
                    {segment.name === 'Family-Focused' && (
                      <>
                        <li>• Safety and comfort priority</li>
                        <li>• Long-term value conscious</li>
                        <li>• Practical feature focused</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Radar Chart */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Segment Comparison Radar</h3>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="name" stroke="#999999" />
              <PolarRadiusAxis stroke="#999999" />
              <Radar name="Market Size (000s)" dataKey="marketSize" stroke="#0173f5" fill="#0173f5" fillOpacity={0.25} />
              <Radar name="Adoption Rate (%)" dataKey="adoptionRate" stroke="#00c2f2" fill="#00c2f2" fillOpacity={0.25} />
              <Radar name="Avg Income (10K)" dataKey="avgIncome" stroke="#00e0ff" fill="#00e0ff" fillOpacity={0.25} />
              <Legend />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Marketing Approaches */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphic p-6 space-y-4">
            <h4 className="text-xl font-bold text-primary">P0 Segments Strategy</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">→</span>
                <span><strong>Tech Enthusiasts:</strong> Highlight autonomous features, software updates, tech integrations</span>
              </li>
              <li className="flex gap-3">
                <span className="text-secondary font-bold">→</span>
                <span><strong>Marketing:</strong> TechCrunch partnerships, YouTube channels, AI showcases, beta programs</span>
              </li>
            </ul>
          </div>

          <div className="glassmorphic p-6 space-y-4">
            <h4 className="text-xl font-bold text-secondary">P1 Segments Strategy</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span><strong>Eco-Conscious:</strong> Carbon footprint reduction, sustainability certifications, green initiatives</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span><strong>Luxury Seekers:</strong> Premium materials, exclusive editions, VIP experiences, concierge service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Go-to-Market Timeline */}
        <div className="glassmorphic p-6 space-y-4">
          <h3 className="text-xl font-bold text-accent">Market Penetration Timeline</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-primary min-w-20">Q1 2025</span>
              <div className="flex-1 h-2 bg-muted rounded-full">
                <div className="h-2 bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: '25%' }} />
              </div>
              <span className="text-sm text-muted-foreground">15% market adoption</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-secondary min-w-20">Q2 2025</span>
              <div className="flex-1 h-2 bg-muted rounded-full">
                <div className="h-2 bg-gradient-to-r from-secondary to-accent rounded-full" style={{ width: '35%' }} />
              </div>
              <span className="text-sm text-muted-foreground">22% market adoption</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-accent min-w-20">Q4 2025</span>
              <div className="flex-1 h-2 bg-muted rounded-full">
                <div className="h-2 bg-gradient-to-r from-accent to-primary rounded-full" style={{ width: '50%' }} />
              </div>
              <span className="text-sm text-muted-foreground">35% market adoption</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-primary min-w-20">2026</span>
              <div className="flex-1 h-2 bg-muted rounded-full">
                <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full" style={{ width: '75%' }} />
              </div>
              <span className="text-sm text-muted-foreground">50%+ market adoption</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
