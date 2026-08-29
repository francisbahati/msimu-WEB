'use client'

import { useState } from 'react'
import Link from 'next/link'

// Blog data – focused on Msimu IT's actual portfolio and Tanzanian market
const blogData = [
  {
    id: 'custom-software-business-growth',
    category: 'Software Development',
    title: 'Why Growing Businesses Need Custom Software Solutions',
    excerpt:
      'Many businesses still depend on manual processes and disconnected tools. Custom software helps organizations automate operations, improve efficiency, manage data better, and build systems that grow with their needs.',
    author: 'Msimu IT Solutions',
    date: 'August 2026',
    readTime: '5 min read',
    img: '/bahati.png',
    featured: true,
  },
  {
    id: 'cybersecurity-small-businesses',
    category: 'Cybersecurity',
    title: 'Cybersecurity Best Practices Every Tanzanian Business Should Know',
    excerpt:
      'Businesses of all sizes face increasing digital threats. Learn practical ways to protect company data, secure systems, reduce risks, and build a stronger cybersecurity foundation.',
    author: 'Msimu IT Solutions',
    date: 'August 2026',
    readTime: '6 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'school-management-systems',
    category: 'Education Technology',
    title: 'How Digital School Management Systems Improve Education Operations',
    excerpt:
      'Schools can simplify administration, student records, reporting, and communication by adopting reliable digital management systems designed for their daily operations.',
    author: 'Msimu IT Solutions',
    date: 'July 2026',
    readTime: '5 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'tourism-digital-transformation',
    category: 'Tourism Technology',
    title: 'Why Tourism Businesses in Tanzania Need a Strong Digital Presence',
    excerpt:
      'From tour operators to hotels, digital platforms and SEO help tourism businesses reach more customers, increase visibility, and compete in the global market.',
    author: 'Msimu IT Solutions',
    date: 'July 2026',
    readTime: '4 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'backup-disaster-recovery',
    category: 'IT Infrastructure',
    title: 'Backup and Disaster Recovery: Protecting Your Business Data',
    excerpt:
      'Data loss can stop business operations. A proper backup and recovery strategy helps organizations protect important information and recover quickly from unexpected incidents.',
    author: 'Msimu IT Solutions',
    date: 'June 2026',
    readTime: '6 min read',
    img: '/bahati.png',
    featured: false,
  },
  {
    id: 'digital-transformation-tanzania',
    category: 'Digital Transformation',
    title: 'Digital Transformation: Helping Tanzanian Businesses Work Smarter',
    excerpt:
      'Technology is changing how businesses operate. Learn how digital solutions, automation, and better systems can improve productivity and customer experience.',
    author: 'Msimu IT Solutions',
    date: 'June 2026',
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
      {/* ===== HERO with left-fade effect ===== */}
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
            Technology insights <em>for</em>
            <br />
            modern businesses.
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            Practical insights on software development, cybersecurity, IT infrastructure,
            digital transformation, and technology solutions helping businesses grow in
            Tanzania and East Africa.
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
              Practical technology insights, digital trends, and solutions to help businesses
              make smarter decisions and grow in the digital era.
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