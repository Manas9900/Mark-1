export const DASHBOARD_DATA = {
  marketOpportunity: {
    totalMarket: 2500000,
    targetSegment: 850000,
    projectedMarketShare: 12,
    pricePoint: 49900,
  },
  
  demographics: {
    primaryAge: { label: '25-45', percentage: 65 },
    secondaryAge: { label: '45-65', percentage: 25 },
    tertiaryAge: { label: '18-24', percentage: 10 },
  },

  salesProjection: [
    { month: 'Q1 2025', units: 2400, revenue: 120 },
    { month: 'Q2 2025', units: 3200, revenue: 160 },
    { month: 'Q3 2025', units: 5100, revenue: 255 },
    { month: 'Q4 2025', units: 7200, revenue: 360 },
    { month: 'Q1 2026', units: 9800, revenue: 490 },
    { month: 'Q2 2026', units: 12400, revenue: 620 },
  ],

  competitorAnalysis: [
    { name: 'Tesla Model X', price: 79950, range: 348, score: 92 },
    { name: 'Rivian R1S', price: 73500, range: 330, score: 88 },
    { name: 'Falcon EV', price: 49900, range: 320, score: 95 },
    { name: 'Lucid Gravity', price: 69900, range: 516, score: 94 },
    { name: 'Mercedes EQE', price: 102000, range: 260, score: 89 },
  ],

  influencerStrategy: [
    { tier: 'Mega', reach: 5000000, cost: 500000, expectedConversions: 12500 },
    { tier: 'Macro', reach: 1000000, cost: 150000, expectedConversions: 3500 },
    { tier: 'Micro', reach: 100000, cost: 20000, expectedConversions: 800 },
    { tier: 'Nano', reach: 10000, cost: 2000, expectedConversions: 150 },
  ],

  testDriveCampaign: [
    { city: 'Los Angeles', bookings: 245, conversions: 68 },
    { city: 'San Francisco', bookings: 189, conversions: 54 },
    { city: 'New York', bookings: 312, conversions: 92 },
    { city: 'Miami', bookings: 156, conversions: 45 },
    { city: 'Seattle', bookings: 98, conversions: 28 },
  ],

  digitalToDealership: {
    webTraffic: 450000,
    leadGeneration: 12500,
    dealershipVisits: 5600,
    closedSales: 1890,
    conversionRate: 4.2,
  },

  ownershipModel: {
    outright: 35,
    lease: 28,
    financing: 37,
  },

  targetSegments: [
    {
      name: 'Tech Enthusiasts',
      size: 450000,
      avgIncome: 120000,
      adoptionRate: 18,
      priority: 'P0',
    },
    {
      name: 'Eco-Conscious',
      size: 320000,
      avgIncome: 95000,
      adoptionRate: 22,
      priority: 'P1',
    },
    {
      name: 'Luxury Seekers',
      size: 280000,
      avgIncome: 180000,
      adoptionRate: 14,
      priority: 'P1',
    },
    {
      name: 'Family-Focused',
      size: 400000,
      avgIncome: 85000,
      adoptionRate: 10,
      priority: 'P2',
    },
  ],

  campaignMetrics: {
    impressions: 45200000,
    clicks: 1280000,
    leads: 12500,
    testDrives: 5600,
    sales: 1890,
  },

  regionalPerformance: [
    { region: 'West Coast', sales: 620, growth: 28 },
    { region: 'Northeast', sales: 450, growth: 22 },
    { region: 'Midwest', sales: 320, growth: 18 },
    { region: 'South', sales: 400, growth: 15 },
  ],
};
