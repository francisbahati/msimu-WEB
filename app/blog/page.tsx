'use client'

import { useState } from 'react'
import Link from 'next/link'

// Inline blog data – Tanzania-focused, established 2022
const blogData = [
  {
    id: 'cloud-migration-tanzania',
    category: 'Cloud Strategy',
    title: 'Why Tanzanian Enterprises Are Getting Cloud Migration Wrong — and How to Fix It',
    excerpt:
      'Too many organisations migrate to the cloud chasing cost savings, only to discover their bills have tripled within a year. We examine the five most common architectural mistakes and the engineering principles that prevent them — drawn from real migrations across East Africa.',
    author: 'Grace Mwakipesile · CTO',
    date: '12 April 2022',
    readTime: '8 min read',
    img: '/bahati.png',
    featured: true,
  },
  {
    id: 'cybersecurity-tanzania',
    category: 'Cybersecurity',
    title: 'Building a Cybersecurity Culture in Tanzania’s Financial Sector',
    excerpt:
      'With digital banking on the rise, financial institutions face increasing threats. We explore how Tanzanian banks can adopt zero‑trust architectures and foster a security‑first mindset across their organisations.',
    author: 'David Mushi · Security Lead',
    date: '28 March 2022',
    readTime: '6 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'data-analytics',
    category: 'Data & Analytics',
    title: 'Turning Data into Decisions: Analytics for East African SMEs',
    excerpt:
      'Small and medium enterprises are sitting on vast amounts of data but struggle to extract value. We share practical frameworks for implementing cost‑effective analytics that drive real business outcomes.',
    author: 'Sarah Kapinga · Data Strategist',
    date: '15 March 2022',
    readTime: '5 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'digital-transformation',
    category: 'Digital Transformation',
    title: 'The Digital Maturity Curve: Where Does Your Organisation Stand?',
    excerpt:
      'Digital transformation isn’t about technology alone — it’s about people, processes, and culture. We break down the stages of digital maturity and how to accelerate your journey in the Tanzanian context.',
    author: 'John Lema · Transformation Lead',
    date: '2 March 2022',
    readTime: '7 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'agile-tanzania',
    category: 'Agile & DevOps',
    title: 'Agile Adoption in Tanzania: Lessons from the Trenches',
    excerpt:
      'Agile isn’t just for software teams. We share lessons from successful agile transformations across Tanzanian enterprises — from banking to logistics — and how to avoid common pitfalls.',
    author: 'Martha Kija · Agile Coach',
    date: '18 February 2022',
    readTime: '6 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'future-of-work',
    category: 'Future of Work',
    title: 'The Future of Work in Tanzania: Hybrid, Distributed, and Digital',
    excerpt:
      'The pandemic accelerated remote work, but the future is hybrid. We explore how Tanzanian organisations can build resilient, distributed teams while maintaining culture and collaboration.',
    author: 'Peter Mbise · People & Culture Lead',
    date: '5 February 2022',
    readTime: '5 min read',
    img: '/bahati.png',
    featured: false,
  },
]

export default function Insights() {
  const [category, setCategory] = useState<string>('All Topics')
  const categories: string[] = ['All Topics', ...new Set(blogData.map((b) => b.category))]

  const filtered = category === 'All Topics' ? blogData : blogData.filter((b) => b.category === category)

  // Featured post (only show when "All Topics" is selected)
  const featuredPost = blogData.find((b) => b.featured)

  return (
    <div className="page">
      {/* ===== HERO ===== */}
      <div className="page-hero page-hero-fade-left">
        <div className="page-hero-bg">
          <img src="/bahati.png" alt="Technology thinking" />
          <div className="page-hero-vignette"></div>
        </div>
        <div className="page-hero-inner">
          <div className="ph-num">INSIGHTS / THINKING</div>
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">From Our Consultants</span>
          </div>
          <h2 className="title" data-reveal data-delay="1">
            Ideas that <em>move</em>
            <br />
            the industry forward.
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            Expert perspectives on enterprise technology, cloud strategy, cybersecurity, data,
            and digital transformation — written by the practitioners doing the work, here in
            Tanzania.
          </p>
          <div className="blog-hero-cats" data-reveal data-delay="3">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`blog-cat-pill ${cat === category ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== BLOG CONTENT ===== */}
      <section style={{ padding: '40px 5% 0' }}>
        {/* Featured Post – only when "All Topics" is selected */}
        {category === 'All Topics' && featuredPost && (
          <div className="blog-featured">
            <div className="blog-feat-img">
              <img src={featuredPost.img} alt={featuredPost.title} />
              <div className="img-overlay"></div>
            </div>
            <div className="blog-feat-body">
              <div className="blog-feat-label">{featuredPost.category}</div>
              <div className="blog-feat-title">{featuredPost.title}</div>
              <p className="blog-feat-excerpt">{featuredPost.excerpt}</p>
              <div className="blog-feat-meta">
                <span className="author-dot"></span>
                <span>{featuredPost.author}</span>
                <span>·</span>
                <span>{featuredPost.date}</span>
                <span>·</span>
                <span style={{ fontFamily: 'var(--ff-mono)' }}>{featuredPost.readTime}</span>
              </div>
              <Link
                href={`/insights/${featuredPost.id}`}
                className="arrow-btn"
                style={{ marginTop: '1.5rem', display: 'inline-flex', textDecoration: 'none' }}
              >
                Read Article →
              </Link>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div
          className={`articles-grid ${category !== 'All Topics' ? 'has-horizontal' : ''}`}
          style={{ marginTop: category === 'All Topics' ? '4rem' : '2rem' }}
        >
          {filtered.map((item) => (
            <Link
              href={`/insights/${item.id}`}
              key={item.id}
              className={`article-card ${category !== 'All Topics' ? 'horizontal' : ''}`}
              style={{ textDecoration: 'none' }}
            >
              <div className="ac-img">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="ac-body">
                <div className="ac-cat">{item.category}</div>
                <div className="ac-title">{item.title}</div>
                <p className="ac-excerpt">{item.excerpt}</p>
                <div className="ac-meta">
                  <span>
                    {item.author} · {item.date}
                  </span>
                  <span className="ac-read">{item.readTime} →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter */}
        <div className="newsletter-strip">
          <div>
            <div className="label">
              <div className="label-line"></div>
              <span className="label-text">Stay Informed</span>
            </div>
            <div className="nl-title">Get insights delivered to your inbox</div>
            <p className="nl-sub">
              New articles every two weeks. No spam, no fluff — just actionable technology
              intelligence for enterprise decision-makers in Tanzania and beyond.
            </p>
          </div>
          <div>
            <div className="nl-form">
              <input className="nl-input" type="email" placeholder="your@company.com" />
              <button className="nl-btn">Subscribe</button>
            </div>
            <p
              style={{
                fontSize: '0.72rem',
                color: 'var(--ash)',
                marginTop: '0.8rem',
                fontFamily: 'var(--ff-mono)',
              }}
            >
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}