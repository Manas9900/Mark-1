'use client';

import { DASHBOARD_DATA } from '@/lib/constants';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield } from 'lucide-react';

export function CompetitiveLandscape() {
  const competitors = DASHBOARD_DATA.competitorAnalysis;

  // Prepare data for scatter chart
  const chartData = competitors.map(comp => ({
    name: comp.name,
    price: comp.price,
    range: comp.range,
    score: comp.score,
  }));

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <Shield className="w-10 h-10 text-secondary" />
            Competitive Landscape
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Falcon EV delivers superior value through intelligent pricing, extended range, and cutting-edge technology.
          </p>
        </div>

        {/* Chart Section */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Price vs. Range Analysis</h3>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                type="number" 
                dataKey="price" 
                name="Price ($)" 
                stroke="#999999"
                label={{ value: 'Price ($)', position: 'insideBottomRight', offset: -5 }}
              />
              <YAxis 
                type="number" 
                dataKey="range" 
                name="Range (mi)" 
                stroke="#999999"
                label={{ value: 'Range (miles)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
                formatter={(value) => value}
              />
              <Scatter 
                name="Competitors" 
                data={chartData.filter(d => d.name !== 'Falcon EV')} 
                fill="#666666" 
              />
              <Scatter 
                name="Falcon EV" 
                data={chartData.filter(d => d.name === 'Falcon EV')} 
                fill="#00c2f2" 
              />
            </ScatterChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground text-center mt-4">
            Falcon EV positioned for maximum value: optimal price point with competitive range
          </p>
        </div>

        {/* Competitor Comparison Table */}
        <div className="glassmorphic-glow p-8 overflow-x-auto">
          <h3 className="text-2xl font-bold mb-6">Head-to-Head Comparison</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Vehicle</th>
                <th className="text-right py-3 px-4 font-semibold">Price</th>
                <th className="text-right py-3 px-4 font-semibold">Range</th>
                <th className="text-right py-3 px-4 font-semibold">Score</th>
                <th className="text-right py-3 px-4 font-semibold">Value Index</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((comp) => {
                const valueIndex = ((comp.range / comp.price) * 1000).toFixed(2);
                const isTopOption = comp.name === 'Falcon EV';
                return (
                  <tr 
                    key={comp.name}
                    className={`border-b border-border/50 ${isTopOption ? 'bg-primary/10' : ''}`}
                  >
                    <td className="py-4 px-4 font-semibold">
                      {comp.name}
                      {isTopOption && <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-1 rounded">BEST VALUE</span>}
                    </td>
                    <td className="py-4 px-4 text-right">${comp.price.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right">{comp.range} mi</td>
                    <td className="py-4 px-4 text-right">{comp.score}/100</td>
                    <td className="py-4 px-4 text-right text-accent font-semibold">{valueIndex}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Key Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphic p-6 space-y-4">
            <h4 className="text-xl font-bold text-accent">Falcon Advantages</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span>Best-in-class value at $49,900 starting price</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span>320-mile range with affordable charging</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span>Advanced autonomous driving features standard</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-bold">✓</span>
                <span>Superior interior space and comfort</span>
              </li>
            </ul>
          </div>

          <div className="glassmorphic p-6 space-y-4">
            <h4 className="text-xl font-bold text-primary">Strategic Positioning</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Premium features at mid-market pricing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Direct-to-consumer model reduces costs</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Innovation-first design philosophy</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold">→</span>
                <span>Sustainability at every touchpoint</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
