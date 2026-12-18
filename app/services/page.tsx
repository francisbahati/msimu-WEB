'use client'

import Link from 'next/link'
import {
  LuCode,
  LuShield,
  LuTarget,
  LuWrench,
  LuChartNoAxesColumnIncreasing,
  LuSearch,
  LuMonitor
} from 'react-icons/lu'

export default function ServicesPage() {
  const services = [
    {
      id: 'custom-software',
      number: '01',
      icon: LuCode,
      image: '/keyboard.webp',
      title: 'Custom Software Development',
      description:
        'We design and deliver tailor‑made CRM, ERP, SaaS platforms, and mobile applications that fit your unique workflows. Every solution is built for speed, scalability, and long‑term reliability.',
      features: [
        'Enterprise‑grade web & mobile applications',
        'Modernisation of legacy systems',
        'API‑first, cloud‑native architectures',
        'CI/CD pipelines and DevOps integration',
      ],
    },
    {
      id: 'cybersecurity',
      number: '02',
      icon: LuShield,
      image: '/security awarenes.webp',
      title: 'Cybersecurity & Compliance',
      description:
        'Safeguard your business with our comprehensive security portfolio – from penetration testing and zero‑trust design to NDPR/GDPR compliance and around‑the‑clock threat monitoring.',
      features: [
        'Vulnerability scanning & penetration testing',
        'Zero‑trust architecture implementation',
        'Regulatory compliance audits (NDPR, GDPR, ISO 27001)',
        'Managed detection and response (MDR)',
      ],
    },
    {
      id: 'it-strategy',
      number: '03',
      icon: LuTarget,
      image: '/bahati.png',
      title: 'IT Strategy & Transformation',
      description:
        'We work alongside your leadership to align technology investments with business ambitions. Our advisory covers roadmaps, operating model redesigns, vendor selection, and business case development.',
      features: [
        'IT maturity and capability assessments',
        'Strategic technology roadmaps',
        'Vendor evaluation and procurement support',
        'Change management and adoption programmes',
      ],
    },
    {
      id: 'it-support',
      number: '04',
      icon: LuWrench,
      image: '/bahati.png',
      title: 'IT Infrastructure & Managed IT',
      description:
        'Provide your team with dependable, responsive technical support – whether on‑site or remote. We handle hardware repairs, user training, and troubleshooting with SLA‑backed response times.',
      features: [
        '24/7 proactive monitoring and alerting',
        'Server, network, and cloud infrastructure management',
        'On-site and remote technical support',
        'Hardware procurement, installation, and repair',
        'Backup, disaster recovery, and business continuity planning',
        'User training, onboarding, and technical guidance'
      ],
    },
    {
      id: 'seo',
      number: '05',
      icon: LuChartNoAxesColumnIncreasing,
      image: '/bahati.png',
      title: 'Search Engine Optimization',
      description:
        'Improve your online presence and attract high‑quality leads with our data‑driven SEO strategies. We optimise content, technical performance, and local search to boost conversions.',
      features: [
        'Comprehensive keyword research',
        'On‑page and technical optimisation',
        'Local SEO (Google Business Profile, maps)',
        'Performance analytics and conversion tracking',
      ],
    },
    {
      id: 'system-auditing',
      number: '06',
      icon: LuSearch,
      image: '/bahati.png',
      title: 'System Auditing',
      description:
        'Gain full visibility into your IT environment with rigorous audits of your infrastructure, applications, and processes. We uncover risks, inefficiencies, and compliance gaps – and give you a clear plan to fix them.',
      features: [
        'Infrastructure and network audits',
        'Security posture reviews',
        'Compliance gap analysis',
        'Actionable remediation roadmaps',
      ],
    },
    // removed the stray comma here
  ]

  return (
    <div className="page">
      {/* ===== HERO with left-fade effect ===== */}
      <div className="page-hero page-hero-fade-left">
        <div className="page-hero-bg">
          <img src="/keyboard.webp" alt="Enterprise IT Services" />
          <div className="page-hero-vignette"></div>
        </div>
        <div className="page-hero-inner">
          <div className="ph-num">WHAT WE DO</div>
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Our Services</span>
          </div>
          <h2 className="title" data-reveal data-delay="1">
            Enterprise‑grade IT solutions <br />
            <em>built for your growth</em>
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            From strategy to execution, we combine deep technical expertise with commercial
            discipline. Explore our full range of services below.
          </p>
        </div>
      </div>

      {/* ===== SERVICES LIST ===== */}
      <section id="svc-page" style={{ padding: '60px 5% 120px' }}>
        <div className="svc-list">
          {services.map((svc, index) => (
            <div
              key={svc.id}
              className="svc-item"
              data-reveal
              data-delay={index > 0 ? '1' : ''}
            >
              {/* Service image */}
              <div className="svc-img">
                <img src={svc.image} alt={svc.title} />
              </div>

              <div className="svc-body">
                <div className="svc-num2">{svc.number}</div>
                <span className="svc-icon">
                  <svc.icon size={28} strokeWidth={1.5} />
                </span>
                <div className="svc-t">{svc.title}</div>
                <p className="svc-d">{svc.description}</p>

                {/* Feature list */}
                <ul
                  style={{
                    marginTop: '1.2rem',
                    listStyle: 'none',
                    padding: 0,
                  }}
                >
                  {svc.features.map((feature) => (
                    <li
                      key={feature}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        color: 'var(--ash2)',
                        fontSize: '0.85rem',
                        padding: '0.3rem 0',
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                      }}
                    >
                      <span style={{ color: 'var(--gold)', fontSize: '0.7rem' }}>
                        ◆
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${svc.id}`}
                  className="arrow-btn"
                  style={{ marginTop: '1.8rem', display: 'inline-flex' }}
                >
                  Learn More →
                </Link>
              </div>

              {/* Animated hover bar */}
              <div className="svc-hover-bar"></div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section id="home-cta" style={{ padding: '80px 5%' }}>
        <div className="hcta-bg">
          <img src="/bahati.png" alt="Arusha skyline" />
          <div className="hcta-grad"></div>
        </div>
        <div className="hcta-inner">
          <div className="label" style={{ justifyContent: 'center' }} data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Let's Build Together</span>
          </div>
          <h2 className="hcta-title" data-reveal data-delay="1">
            Ready to transform your <br />
            <em>IT operations?</em>
          </h2>
          <p className="hcta-sub" data-reveal data-delay="2">
            Whether you need a single service or a full transformation, we're here to help.
            Schedule a free consultation and let's discuss your goals.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '1.2rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
            data-reveal
            data-delay="3"
          >
            <Link href="/contact" className="btn btn-gold">
              <span>Start a Project</span>
            </Link>
            <Link href="/cases" className="btn btn-ghost">
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}