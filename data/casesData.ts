export interface Case {
  category: string
  year: string
  title: string
  description: string
  resultVal: string
  resultUnit: string
  img: string
  featured: boolean
}

export const casesData: Case[] = [
  {
    category: 'Financial Services',
    year: '2023',
    title: 'Core Banking API Platform Modernisation — Tier-1 Nigerian Bank',
    description:
      'Rebuilt a legacy monolithic core banking integration layer into a modern, event-driven microservices architecture — enabling real-time transaction processing across 4.2 million accounts and dramatically reducing system downtime.',
    resultVal: '87%',
    resultUnit: 'Reduction in API latency · 4.2M accounts · 18-month delivery',
    img: '/cases-banking.jpg',
    featured: true,
  },
  {
    category: 'Energy',
    year: '2022',
    title: 'Field Operations ERP — Major Oil & Gas Operator',
    description:
      'Custom ERP system covering logistics, inventory, and field workforce management across 120 depots nationwide.',
    resultVal: '₦210M',
    resultUnit: 'Annual savings',
    img: '/blog-erp.png',
    featured: false,
  },
  {
    category: 'Public Sector',
    year: '2021',
    title: 'Revenue Management & Citizen Portal — Lagos State',
    description:
      'End-to-end digital transformation of state revenue collection with integrated payment gateway and taxpayer self-service.',
    resultVal: '3.1×',
    resultUnit: 'Increase in monthly IGR',
    img: '/blog-government.jpg',
    featured: false,
  },
  {
    category: 'Healthcare',
    year: '2022',
    title: 'Unified Patient Records — National Hospital Group (14 Sites)',
    description:
      'HIPAA-aligned electronic medical records platform connecting 14 hospital sites with biometric patient identification.',
    resultVal: '14',
    resultUnit: 'Sites live in 8 months',
    img: '/cases-healthcare.jpg',
    featured: false,
  },
  {
    category: 'Telecoms',
    year: '2023',
    title: 'Network Outage Prediction Engine — ML Pipeline',
    description:
      'Real-time ML pipeline analysing 2.4TB daily telemetry to predict and pre-empt network degradation 40 minutes in advance.',
    resultVal: '62%',
    resultUnit: 'Less unplanned downtime',
    img: '/cases-telecoms.jpg',
    featured: false,
  },
  {
    category: 'Retail',
    year: '2024',
    title: 'Omnichannel Commerce Platform — Leading West African Retailer',
    description:
      'Unified digital commerce platform integrating POS, inventory, loyalty, and e-commerce across 80 retail locations in 6 countries.',
    resultVal: '220%',
    resultUnit: 'Increase in online revenue',
    img: '/cases-retail.png',
    featured: false,
  },
]