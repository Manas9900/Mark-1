'use client';

import { DASHBOARD_DATA } from '@/lib/constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Navigation } from 'lucide-react';

export function TestDriveCampaign() {
  const campaigns = DASHBOARD_DATA.testDriveCampaign;

  const totalBookings = campaigns.reduce((sum, city) => sum + city.bookings, 0);
  const totalConversions = campaigns.reduce((sum, city) => sum + city.conversions, 0);
  const conversionRate = ((totalConversions / totalBookings) * 100).toFixed(1);

  // Chart data
  const chartData = campaigns.map(city => ({
    city: city.city,
    bookings: city.bookings,
    conversions: city.conversions,
  }));

  return (
    <section className="py-20 px-4 bg-background relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-balance flex items-center gap-3">
            <Navigation className="w-10 h-10 text-primary" />
            Test Drive Campaign
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Strategic test drive events in key metropolitan areas driving high conversion rates and brand affinity.
          </p>
        </div>

        {/* Campaign Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Total Bookings</p>
            <p className="text-4xl font-bold text-primary">{totalBookings.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Scheduled tests</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Sales Conversions</p>
            <p className="text-4xl font-bold text-secondary">{totalConversions.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Closed orders</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Conversion Rate</p>
            <p className="text-4xl font-bold text-accent">{conversionRate}%</p>
            <p className="text-xs text-muted-foreground">Test to sale</p>
          </div>
          <div className="glassmorphic-glow p-8 space-y-2">
            <p className="text-sm text-muted-foreground">Avg Deal Value</p>
            <p className="text-4xl font-bold text-primary">$49.9K</p>
            <p className="text-xs text-muted-foreground">Per order</p>
          </div>
        </div>

        {/* Area Chart */}
        <div className="glassmorphic-glow p-8">
          <h3 className="text-2xl font-bold mb-6">Regional Performance</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0173f5" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#0173f5" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorConversions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00c2f2" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00c2f2" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="city" stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a25', border: '1px solid #2a2a35' }}
              />
              <Area 
                type="monotone" 
                dataKey="bookings" 
                stroke="#0173f5" 
                fillOpacity={1} 
                fill="url(#colorBookings)" 
                name="Bookings"
              />
              <Area 
                type="monotone" 
                dataKey="conversions" 
                stroke="#00c2f2" 
                fillOpacity={1} 
                fill="url(#colorConversions)" 
                name="Conversions"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* City Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaigns.map((campaign, idx) => {
            const cityConversionRate = ((campaign.conversions / campaign.bookings) * 100).toFixed(1);
            return (
              <div key={idx} className="glassmorphic p-6 space-y-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xl font-bold">{campaign.city}</h4>
                  <span className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded-full">
                    {cityConversionRate}% conversion
                  </span>
                </div>
                
                <div className="space-y-4 pt-4 border-t border-border">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Test Drive Bookings</span>
                      <span className="font-semibold text-primary">{campaign.bookings}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" 
                        style={{ width: `${(campaign.bookings / 312) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sales Conversions</span>
                      <span className="font-semibold text-accent">{campaign.conversions}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-secondary to-accent h-2 rounded-full" 
                        style={{ width: `${(campaign.conversions / 92) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="bg-primary/10 p-3 rounded">
                      <p className="text-muted-foreground">Revenue</p>
                      <p className="font-bold text-primary">${(campaign.conversions * 49.9).toFixed(0)}M</p>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded">
                      <p className="text-muted-foreground">Avg per booking</p>
                      <p className="font-bold text-secondary">${(49.9 * 1000 / campaign.bookings).toFixed(0)}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Campaign Strategy */}
        <div className="glassmorphic p-6 space-y-4">
          <h3 className="text-xl font-bold text-accent">Event Strategy</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <p className="font-semibold text-foreground">Premium Venues</p>
              <p className="text-muted-foreground">High-traffic locations in affluent neighborhoods</p>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-foreground">Expert Ambassadors</p>
              <p className="text-muted-foreground">Trained specialists providing personalized experiences</p>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-foreground">Follow-up Program</p>
              <p className="text-muted-foreground">Personalized outreach and incentive offers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
