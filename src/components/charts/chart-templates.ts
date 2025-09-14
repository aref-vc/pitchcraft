export interface ChartTemplate {
  id: string;
  name: string;
  type: 'line' | 'bar' | 'area' | 'pie' | 'funnel' | 'scatter' | 'radar';
  category: 'financial' | 'growth' | 'market' | 'comparison' | 'distribution';
  description: string;
  icon: string;
  sampleData: any[];
  dataStructure: {
    required: string[];
    optional: string[];
    example: Record<string, any>;
  };
}

export const CHART_TEMPLATES: ChartTemplate[] = [
  // Financial Charts
  {
    id: 'revenue-growth',
    name: 'Revenue Growth',
    type: 'line',
    category: 'financial',
    description: 'Show revenue growth over time',
    icon: '📈',
    sampleData: [
      { month: 'Jan', revenue: 12000, projectedRevenue: 12000 },
      { month: 'Feb', revenue: 15000, projectedRevenue: 14000 },
      { month: 'Mar', revenue: 18000, projectedRevenue: 16000 },
      { month: 'Apr', revenue: 22000, projectedRevenue: 19000 },
      { month: 'May', revenue: 28000, projectedRevenue: 22000 },
      { month: 'Jun', revenue: 35000, projectedRevenue: 26000 }
    ],
    dataStructure: {
      required: ['period', 'value'],
      optional: ['projected', 'target'],
      example: { period: 'Jan', value: 12000, projected: 14000 }
    }
  },
  {
    id: 'funding-rounds',
    name: 'Funding Rounds',
    type: 'bar',
    category: 'financial',
    description: 'Display funding raised by round',
    icon: '💰',
    sampleData: [
      { round: 'Pre-Seed', amount: 250000, valuation: 2000000 },
      { round: 'Seed', amount: 1500000, valuation: 8000000 },
      { round: 'Series A', amount: 5000000, valuation: 25000000 },
      { round: 'Series B', amount: 15000000, valuation: 75000000 }
    ],
    dataStructure: {
      required: ['round', 'amount'],
      optional: ['valuation', 'investors'],
      example: { round: 'Seed', amount: 1500000, valuation: 8000000 }
    }
  },
  {
    id: 'burn-rate',
    name: 'Burn Rate & Runway',
    type: 'area',
    category: 'financial',
    description: 'Track cash burn and runway',
    icon: '🔥',
    sampleData: [
      { month: 'Jan', cash: 2000000, burn: 150000, runway: 13 },
      { month: 'Feb', cash: 1850000, burn: 155000, runway: 12 },
      { month: 'Mar', cash: 1695000, burn: 160000, runway: 11 },
      { month: 'Apr', cash: 1535000, burn: 165000, runway: 9 },
      { month: 'May', cash: 1370000, burn: 170000, runway: 8 },
      { month: 'Jun', cash: 1200000, burn: 175000, runway: 7 }
    ],
    dataStructure: {
      required: ['period', 'cash', 'burn'],
      optional: ['runway'],
      example: { period: 'Jan', cash: 2000000, burn: 150000, runway: 13 }
    }
  },

  // Growth Charts
  {
    id: 'user-acquisition',
    name: 'User Acquisition',
    type: 'line',
    category: 'growth',
    description: 'Track user growth metrics',
    icon: '👥',
    sampleData: [
      { month: 'Jan', totalUsers: 1200, newUsers: 1200, activeUsers: 980 },
      { month: 'Feb', totalUsers: 2100, newUsers: 900, activeUsers: 1750 },
      { month: 'Mar', totalUsers: 3400, newUsers: 1300, activeUsers: 2890 },
      { month: 'Apr', totalUsers: 5200, newUsers: 1800, activeUsers: 4420 },
      { month: 'May', totalUsers: 7800, newUsers: 2600, activeUsers: 6630 },
      { month: 'Jun', totalUsers: 11500, newUsers: 3700, activeUsers: 9775 }
    ],
    dataStructure: {
      required: ['period', 'totalUsers'],
      optional: ['newUsers', 'activeUsers', 'churnedUsers'],
      example: { period: 'Jan', totalUsers: 1200, newUsers: 1200, activeUsers: 980 }
    }
  },
  {
    id: 'conversion-funnel',
    name: 'Conversion Funnel',
    type: 'funnel',
    category: 'growth',
    description: 'Show conversion rates through funnel',
    icon: '🔀',
    sampleData: [
      { stage: 'Visitors', count: 10000, percentage: 100 },
      { stage: 'Sign-ups', count: 2000, percentage: 20 },
      { stage: 'Trial Users', count: 1200, percentage: 12 },
      { stage: 'Paying Users', count: 300, percentage: 3 },
      { stage: 'Retained Users', count: 240, percentage: 2.4 }
    ],
    dataStructure: {
      required: ['stage', 'count'],
      optional: ['percentage', 'conversionRate'],
      example: { stage: 'Visitors', count: 10000, percentage: 100 }
    }
  },
  {
    id: 'cohort-retention',
    name: 'Cohort Retention',
    type: 'line',
    category: 'growth',
    description: 'User retention by cohort',
    icon: '⏰',
    sampleData: [
      { week: 'Week 1', jan: 100, feb: 100, mar: 100, apr: 100 },
      { week: 'Week 2', jan: 85, feb: 88, mar: 90, apr: 87 },
      { week: 'Week 4', jan: 68, feb: 72, mar: 75, apr: 70 },
      { week: 'Week 8', jan: 52, feb: 58, mar: 62, apr: 55 },
      { week: 'Week 12', jan: 43, feb: 48, mar: 52, apr: 45 }
    ],
    dataStructure: {
      required: ['period', 'cohort1'],
      optional: ['cohort2', 'cohort3', 'cohort4'],
      example: { period: 'Week 1', cohort1: 100, cohort2: 100 }
    }
  },

  // Market Charts
  {
    id: 'market-share',
    name: 'Market Share',
    type: 'pie',
    category: 'market',
    description: 'Show market share distribution',
    icon: '🥧',
    sampleData: [
      { company: 'Your Company', share: 12, value: 24000000 },
      { company: 'Competitor A', share: 35, value: 70000000 },
      { company: 'Competitor B', share: 28, value: 56000000 },
      { company: 'Competitor C', share: 15, value: 30000000 },
      { company: 'Others', share: 10, value: 20000000 }
    ],
    dataStructure: {
      required: ['name', 'value'],
      optional: ['percentage', 'growth'],
      example: { name: 'Your Company', value: 24000000, percentage: 12 }
    }
  },
  {
    id: 'tam-sam-som',
    name: 'TAM/SAM/SOM',
    type: 'bar',
    category: 'market',
    description: 'Total Addressable Market breakdown',
    icon: '🎯',
    sampleData: [
      { market: 'TAM', size: 150000000000, description: 'Total Addressable Market' },
      { market: 'SAM', size: 15000000000, description: 'Serviceable Addressable Market' },
      { market: 'SOM', size: 500000000, description: 'Serviceable Obtainable Market' }
    ],
    dataStructure: {
      required: ['market', 'size'],
      optional: ['description', 'timeframe'],
      example: { market: 'TAM', size: 150000000000, description: 'Total Addressable Market' }
    }
  },

  // Comparison Charts
  {
    id: 'competitive-analysis',
    name: 'Competitive Analysis',
    type: 'radar',
    category: 'comparison',
    description: 'Compare features across competitors',
    icon: '⚡',
    sampleData: [
      { feature: 'Price', yourCompany: 90, competitor1: 60, competitor2: 80 },
      { feature: 'Features', yourCompany: 85, competitor1: 75, competitor2: 70 },
      { feature: 'UX', yourCompany: 95, competitor1: 80, competitor2: 85 },
      { feature: 'Support', yourCompany: 88, competitor1: 65, competitor2: 75 },
      { feature: 'Integration', yourCompany: 92, competitor1: 70, competitor2: 78 },
      { feature: 'Scalability', yourCompany: 87, competitor1: 85, competitor2: 82 }
    ],
    dataStructure: {
      required: ['feature', 'yourCompany'],
      optional: ['competitor1', 'competitor2', 'competitor3'],
      example: { feature: 'Price', yourCompany: 90, competitor1: 60 }
    }
  },

  // Distribution Charts
  {
    id: 'customer-segments',
    name: 'Customer Segments',
    type: 'pie',
    category: 'distribution',
    description: 'Customer distribution by segment',
    icon: '👨‍💼',
    sampleData: [
      { segment: 'Enterprise', count: 45, revenue: 1800000 },
      { segment: 'SMB', count: 120, revenue: 960000 },
      { segment: 'Startup', count: 85, revenue: 340000 },
      { segment: 'Individual', count: 200, revenue: 400000 }
    ],
    dataStructure: {
      required: ['segment', 'count'],
      optional: ['revenue', 'percentage'],
      example: { segment: 'Enterprise', count: 45, revenue: 1800000 }
    }
  },
  {
    id: 'geography-distribution',
    name: 'Geographic Distribution',
    type: 'bar',
    category: 'distribution',
    description: 'Revenue/users by geography',
    icon: '🌍',
    sampleData: [
      { region: 'North America', revenue: 2400000, users: 15000 },
      { region: 'Europe', revenue: 1800000, users: 12000 },
      { region: 'Asia Pacific', revenue: 900000, users: 8000 },
      { region: 'Latin America', revenue: 450000, users: 4000 },
      { region: 'Others', revenue: 150000, users: 1000 }
    ],
    dataStructure: {
      required: ['region', 'value'],
      optional: ['users', 'growth'],
      example: { region: 'North America', value: 2400000, users: 15000 }
    }
  }
];

export const getChartsByCategory = (category: string) => {
  return CHART_TEMPLATES.filter(template => template.category === category);
};

export const getChartById = (id: string) => {
  return CHART_TEMPLATES.find(template => template.id === id);
};