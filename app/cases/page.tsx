'use client'

import { useState } from 'react'

// Inline case data – Tanzania-focused, established 2022
const casesData = [
  {
    id: 'banking-api',
    category: 'Financial Services',
    year: '2022',
    title: 'Core Banking API Modernization for a Tier-1 Tanzanian Bank',
    description:
      'Replaced a legacy monolithic integration layer with an event‑driven microservices architecture – enabling real‑time processing across 2.8 million customer accounts.',
    resultVal: '76%',
    resultUnit: 'Reduction in API latency',
    img: '/bahati.png',
    featured: true,
  },
  {
    id: 'energy-erp',
    category: 'Energy & Resources',
    year: '2022',
    title: 'Field Operations ERP for a Major Oil & Gas Downstream Operator',
    description:
      'Delivered a bespoke ERP solution covering logistics, inventory, compliance, and workforce coordination across 45 depots nationwide.',
    resultVal: 'TZS 3.2B',
    resultUnit: 'Annual operational savings',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'telecom-billing',
    category: 'Telecommunications',
    year: '2022',
    title: 'Billing System Overhaul for a Regional Telecom Provider',
    description:
      'Re‑architected the billing engine to handle 5 million subscribers with near‑zero downtime, reducing reconciliation errors by 92%.',
    resultVal: '99.99%',
    resultUnit: 'Billing accuracy achieved',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'healthcare-ehr',
    category: 'Healthcare',
    year: '2022',
    title: 'Electronic Health Record (EHR) Platform for a National Hospital Network',
    description:
      'Built a unified EHR system connecting 12 hospitals, enabling secure patient data sharing and reducing administrative overhead by 40%.',
    resultVal: '40%',
    resultUnit: 'Reduction in admin workload',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'public-sector',
    category: 'Public Sector',
    year: '2022',
    title: 'Digital Citizen Services Portal for a Regional Government',
    description:
      'Designed and deployed a one‑stop portal for permits, licenses, and payments – cutting processing times from weeks to hours.',
    resultVal: '85%',
    resultUnit: 'Faster service delivery',
    img: '/bahati.png',
    featured: false,
  },
]

export default function Cases() {
  const [category, setCategory] = useState<string>('All')
  const categories: string[] = ['All', ...new Set(casesData.map((c) => c.category))]

  const filtered = category === 'All' ? casesData : casesData.filter((c) => c.category === category)

  return (
    <div className="page">
      {/* ===== HERO with left-fade effect ===== */}
      <div className="page-hero page-hero-fade-left">
        <div className="page-hero-bg">
          <img src="/bahati.png" alt="Team at work" />
          <div className="page-hero-vignette"></div>
        </div>
        <div className="page-hero-inner">
          <div className="ph-num">WORK / CASE STUDIES</div>
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Our Work</span>
          </div>
          <h2 className="title" data-reveal data-delay="1">
            Results that <em>prove</em> our commitment
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            Since 2022, we have delivered transformative technology solutions across Tanzania
            and the region. Real outcomes, measurable impact, enduring partnerships.
          </p>
        </div>
      </div>

      {/* ===== CASES GRID ===== */}
      <section style={{ padding: '60px 5% 120px' }}>
        <div className="cases-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${cat === category ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="cases-masonry">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className={`case-card2 ${item.featured ? 'featured' : ''} ${
                category !== 'All' ? 'horizontal' : ''
              }`}
            >
              <div className="cc-img">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="cc-body">
                <div className="cc-ind">
                  {item.category} · {item.year}
                </div>
                <div className="cc-title">{item.title}</div>
                <p className="cc-text">{item.description}</p>
                <div className="cc-result">
                  <div className="cc-val">{item.resultVal}</div>
                  <div className="cc-unit">{item.resultUnit}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}