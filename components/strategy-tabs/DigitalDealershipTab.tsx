'use client';

import { Building2, Globe, Calendar, MessageCircle, Zap, Star } from 'lucide-react';

export function DigitalDealershipTab() {
  const tools = [
    {
      icon: Building2,
      title: 'Virtual Showroom',
      impact: 3,
      desc: 'Replaces physical visit for initial exploration — 360° vehicle experience from home',
    },
    {
      icon: Zap,
      title: 'AI Chatbot',
      impact: 3,
      desc: 'Answers 80% of questions instantly — removes friction, keeps buyer in funnel',
    },
    {
      icon: Calendar,
      title: 'Test-Drive Booking',
      impact: 3,
      desc: 'One-click dealer scheduling — converts digital interest into physical intent',
    },
    {
      icon: Globe,
      title: 'Range Simulator',
      impact: 3,
      desc: 'Eliminates range anxiety using personal trip data — highest anxiety reducer',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Nurturing',
      impact: 3,
      desc: 're-engages 70% of dropped leads — pushes warm prospects back into funnel',
    },
  ];

  const channels = [
    { name: 'YouTube', reach: 5, intent: 4, quality: 4, cost: 4, booking: 4 },
    { name: 'Instagram', reach: 4, intent: 3, quality: 2, cost: 4, booking: 2 },
    { name: 'Website', reach: 2, intent: 5, quality: 5, cost: 5, booking: 5 },
    { name: 'WhatsApp', reach: 2, intent: 4, quality: 5, cost: 5, booking: 5 },
    { name: 'Email', reach: 2, intent: 4, quality: 4, cost: 4, booking: 4 },
  ];

  return (
    <div className="space-y-8">
      {/* Purchase Journey Matrix */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Purchase Journey — Effort vs Intent Matrix</h3>
        <div className="glassmorphic-glow p-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase font-bold">Low Effort, Low Intent</p>
                <h4 className="font-bold text-lg">📱 Social Media</h4>
                <p className="text-sm text-muted-foreground">Reach, Low Intent</p>
              </div>
              <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase font-bold">Medium Effort, Medium Intent</p>
                <h4 className="font-bold text-lg">🌐 Website Exploration</h4>
                <p className="text-sm text-muted-foreground">Research, Building Intent</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3 p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                <p className="text-xs text-secondary uppercase font-bold">High Effort, High Intent</p>
                <h4 className="font-bold text-lg">📅 Test-Drive Booking</h4>
                <p className="text-sm text-muted-foreground">High Intent Confirmed</p>
              </div>
              <div className="space-y-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-xs text-green-500 uppercase font-bold">Maximum Effort, Max Intent</p>
                <h4 className="font-bold text-lg">✅ Showroom + Purchase</h4>
                <p className="text-sm text-muted-foreground">Max Intent → Convert</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-primary">Key Insight:</span> 80–85% of buyers research online — digital is where intent is built, dealerships are where it converts.
            </p>
          </div>
        </div>
      </div>

      {/* Channel Analysis */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Channel × Criteria Analysis</h3>
        <p className="text-sm text-muted-foreground mb-4">
          VRIO-style evaluation of Falcon EV's digital touchpoints against purchase funnel criteria
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Channel</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Reach</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Intent</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Lead Quality</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Cost Eff.</th>
                <th className="text-center py-3 px-4 font-semibold text-foreground">Book Ratio</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((channel, i) => (
                <tr key={i} className="border-b border-border hover:bg-muted/20 transition">
                  <td className="py-3 px-4 font-semibold text-foreground">{channel.name}</td>
                  <td className="text-center py-3 px-4">
                    <StarRating rating={channel.reach} />
                  </td>
                  <td className="text-center py-3 px-4">
                    <StarRating rating={channel.intent} />
                  </td>
                  <td className="text-center py-3 px-4">
                    <StarRating rating={channel.quality} />
                  </td>
                  <td className="text-center py-3 px-4">
                    <StarRating rating={channel.cost} />
                  </td>
                  <td className="text-center py-3 px-4">
                    <StarRating rating={channel.booking} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-sm">
          <p className="text-muted-foreground">
            <span className="font-semibold text-primary">Strategy:</span> Influencer YouTube builds reach; Website + WhatsApp Bot convert leads. Combine all 5 for maximum funnel coverage.
          </p>
        </div>
      </div>

      {/* Digital Tools Impact */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Digital Tools — Impact on Buyer Journey</h3>
        <div className="space-y-3">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <div
                key={i}
                className={`glassmorphic-glow p-6 space-y-3 border-l-4 ${
                  i === 1 || i === 3 ? 'border-green-500 bg-green-500/5' : 'border-primary'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <Icon className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg">{tool.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{tool.desc}</p>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="flex gap-1 flex-shrink-0">
                      {[...Array(3)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-4 h-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">High Impact</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg text-sm">
          <p className="text-muted-foreground">
            <span className="font-semibold text-secondary">Outcome:</span> Combining all 5 tools reduces drop-off at every funnel stage. AI Chatbot + Range Simulator are the highest-ROI investments. Funnel conversion rate: 2–10%.
          </p>
        </div>
      </div>

      {/* Full Digital to Dealership Flow */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold gradient-text">Full Digital → Dealership Journey Pipeline</h3>
        <div className="space-y-2">
          {[
            { metric: '40M', label: 'Campaign Reach', desc: 'Influencer + paid social' },
            { metric: '80%', label: 'Research Online', desc: 'Digital engagement rate' },
            { metric: '2M', label: 'Website Visits', desc: 'High-intent traffic' },
            { metric: '50K', label: 'Test-Drive Bookings', desc: 'Physical dealership visits' },
            { metric: '5K', label: 'Vehicle Sales', desc: 'Closed conversions' },
            { metric: '$150M', label: 'Revenue Target', desc: 'Launch phase revenue' },
          ].map((item, i) => (
            <div key={i} className="glassmorphic-glow p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground uppercase">{item.label}</p>
                  <p className="text-xl font-bold gradient-text">{item.metric}</p>
                </div>
                <p className="text-sm text-muted-foreground text-right">{item.desc}</p>
              </div>
              {i < 5 && (
                <div className="text-center text-secondary mt-2 text-lg">↓</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  if (rating === 5)
    return (
      <div className="flex justify-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>
    );
  if (rating === 4)
    return (
      <div className="flex justify-center gap-1">
        {[...Array(4)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>
    );
  if (rating === 3)
    return (
      <div className="flex justify-center gap-1">
        {[...Array(3)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
        ))}
      </div>
    );
  if (rating === 2)
    return (
      <div className="flex justify-center gap-1">
        {[...Array(2)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-muted text-muted-foreground" />
        ))}
      </div>
    );
  return <span className="text-muted-foreground">–</span>;
}
