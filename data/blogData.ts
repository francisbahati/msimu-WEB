export interface BlogPost {
  id: string
  category: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  img: string
}

export const blogData: BlogPost[] = [
  {
    id: 'ai-ready-data-pipelines',
    category: 'Data & AI',
    title: 'Building AI-Ready Data Pipelines for African Financial Institutions',
    excerpt:
      'The unique data quality, latency, and compliance challenges facing Nigerian fintechs — and the architecture patterns that address them at scale.',
    author: 'Ngozi Okafor',
    date: '28 Mar 2025',
    readTime: '6 min',
    img: '/blog-data-ai.jpg',
  },
  {
    id: 'ndpr-2.0-regulations',
    category: 'Compliance',
    title: 'NDPR 2.0: What the New Regulations Mean for Your Technology Stack',
    excerpt:
      'A practical breakdown of the updated Nigeria Data Protection Regulation — and a prioritised remediation checklist for CIOs and CTOs to act on immediately.',
    author: 'Tunde Fashola',
    date: '15 Mar 2025',
    readTime: '5 min',
    img: '/blog-compliance.jpg',
  },
  {
    id: 'cio-digital-transformation',
    category: 'Digital Transformation',
    title: "The CIO's Playbook for Leading Digital Transformation Without Losing the Organisation",
    excerpt:
      'Change management is where most transformation programmes fail. Here is the framework we use to bring people along — not just processes.',
    author: 'Kola Balogun',
    date: '1 Mar 2025',
    readTime: '9 min',
    img: '/blog-digital-transformation.png',
  },
  {
    id: 'erp-implementation-mistakes',
    category: 'Enterprise Software',
    title: 'ERP Implementation in Africa: 7 Mistakes That Cost Organisations Millions',
    excerpt:
      'Custom ERP projects fail at an alarming rate. These are the seven root causes we have identified across 20+ implementations — and how to avoid each one.',
    author: 'Emeka Okonkwo',
    date: '14 Feb 2025',
    readTime: '7 min',
    img: '/blog-erp.png',
  },
  {
    id: 'zero-trust-architecture',
    category: 'Cybersecurity',
    title: "Zero Trust Is Not a Product — It's an Architecture. Here's How to Build It.",
    excerpt:
      'Most vendors will sell you "zero trust" in a box. Real zero trust is an organisational posture built layer by layer. This is the practical guide.',
    author: 'Tunde Fashola',
    date: '28 Jan 2025',
    readTime: '11 min',
    img: '/blog-zero-trust.jpg',
  },
  {
    id: 'finops-aws-cost-optimization',
    category: 'Cloud Strategy',
    title: "FinOps in Practice: How We Cut a Client's AWS Bill by 58% Without Touching the Architecture",
    excerpt:
      'Cloud cost optimisation does not always require re-architecture. Sometimes it is about visibility, tagging hygiene, and reserved instance strategy. A real case study.',
    author: 'Amaka Osei',
    date: '10 Jan 2025',
    readTime: '6 min',
    img: '/blog-finops.jpg',
  },
  {
    id: 'multi-cloud-strategy',
    category: 'Cloud Strategy',
    title: 'Multi-Cloud vs Single-Cloud: When to Choose Which for African Enterprises',
    excerpt:
      'The debate between multi-cloud and single-cloud strategies is often ideological rather than practical. Here is a framework for making the right decision based on your organisation specific needs.',
    author: 'Adaeze Emeka',
    date: '20 Dec 2024',
    readTime: '8 min',
    img: '/service-cloud.jpg',
  },
  {
    id: 'cloud-migration-checklist',
    category: 'Cloud Strategy',
    title: 'The Pre-Migration Checklist: 15 Things to Do Before Moving to the Cloud',
    excerpt:
      'Most cloud migration failures happen before the migration even begins. This comprehensive checklist covers security, compliance, cost estimation, and technical readiness.',
    author: 'Chinedu Nwosu',
    date: '5 Nov 2024',
    readTime: '7 min',
    img: '/blog-finops.jpg',
  },
  {
    id: 'spreadsheets-to-snowflake',
    category: 'Data & AI',
    title: 'From Spreadsheets to Snowflake: A Practical Data Modernisation Roadmap',
    excerpt:
      'Most mid-market African companies are still running their analytics on Excel. Here is a realistic, phased path to a modern data stack — without the Silicon Valley price tag.',
    author: 'Ngozi Okafor',
    date: '18 Dec 2024',
    readTime: '8 min',
    img: '/blog-snowflake.jpg',
  },
  {
    id: 'digitising-government',
    category: 'Public Sector',
    title: "Digitising Government: Lessons from Nigeria's Most Successful e-Government Projects",
    excerpt:
      'After delivering three major government platforms, we have identified what separates successful public sector technology programmes from the ones that stall.',
    author: 'Michael Omotayo',
    date: '2 Dec 2024',
    readTime: '10 min',
    img: '/blog-government.jpg',
  },
  {
    id: 'building-engineering-team',
    category: 'Culture & Careers',
    title: 'Building a World-Class Engineering Team in Arusha: What We have Learned in 10 Years',
    excerpt:
      'Talent density, compensation benchmarking, technical interviews, and retention — the honest version of what it takes to build and keep great engineers in Nigeria.',
    author: 'Funke Adeyemi',
    date: '15 Nov 2024',
    readTime: '7 min',
    img: '/blog-culture.png',
  },
]