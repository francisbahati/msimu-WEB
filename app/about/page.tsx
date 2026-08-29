'use client'

import {
  LuTarget,
  LuHandshake,
  LuGlobe,
  LuRecycle,
  LuLock,
  LuChartNoAxesColumnIncreasing,
  LuCheck
} from 'react-icons/lu'

export default function About() {
  return (
    <div className="page">
      {/* ===== HERO ===== */}
      <div className="page-hero page-hero-fade-left">
        <div className="page-hero-bg">
          <img src="/bahati.png" alt="Msimu IT Consulting office" />
          <div className="page-hero-vignette"></div>
        </div>
        <div className="page-hero-inner">
          <div className="ph-num">ABOUT US / OUR STORY</div>
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Who We Are</span>
          </div>
          <h2 className="title" data-reveal data-delay="1">
            Built in Tanzania. <br />
            <em>Trusted across Africa.</em>
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            Since 2022, Msimu IT Consulting has been proving that enterprises in East Africa
            deserve world‑class technology partnerships – delivered with local insight and
            global standards.
          </p>
        </div>
      </div>

      {/* ===== STORY ===== */}
      <section id="about-story">
        <div className="about-img-main" data-reveal="left">
          <div className="img-wrap" style={{ height: '100%' }}>
            <img src="/bahati.png" alt="Team working together" />
            <div className="img-overlay"></div>
          </div>
          <div className="about-gold-box">
            <span className="agb-num">2022</span>
            <span className="agb-text">Year Founded</span>
          </div>
        </div>
        <div className="about-text" data-reveal="right">
          <div className="label">
            <div className="label-line"></div>
            <span className="label-text">Our Story</span>
          </div>
          <h2 className="title">A decade of <em>intentional</em> growth</h2>
          <p>
            Founded in Arusha in 2022, Msimu IT Consulting was born from a clear conviction:
            Tanzanian and East African enterprises deserve technology partnerships that match
            the best in the world – but with a deep understanding of local realities. We began
            with a handful of passionate technologists, a small office in Arusha, and an
            unwavering commitment to quality over speed.
          </p>
          <p>
            Within our first year, we have grown into a full‑service IT consultancy serving
            clients across banking, energy, telecommunications, healthcare, and the public
            sector across the region. Our work has helped organisations launch digital
            products, streamline operations, and navigate regulatory environments – always
            with rigour and integrity.
          </p>
          <p>
            We are proudly Tanzanian, regionally connected, and globally minded. We build
            technology that endures – not just for the present, but for the future of Africa's
            digital economy.
          </p>
          <div className="about-certs">
            <div className="acert">
              <span className="acert-icon"><LuCheck size={16} strokeWidth={2} /></span>
              ISO 27001 Certified – Information Security Management
            </div>
            <div className="acert">
              <span className="acert-icon"><LuCheck size={16} strokeWidth={2} /></span>
              TCRA Registered – Tanzania Communications Regulatory Authority
            </div>
            <div className="acert">
              <span className="acert-icon"><LuCheck size={16} strokeWidth={2} /></span>
              AWS Select Tier Partner – Cloud Infrastructure
            </div>
          </div>
        </div>
      </section>

      {/* ===== PHOTO STRIP ===== */}
      <div className="photo-strip-3col">
        <div className="img-wrap" data-reveal>
          <img src="/bahati.png" alt="Office workspace" />
          <div className="img-overlay"></div>
        </div>
        <div className="img-wrap" data-reveal data-delay="1">
          <img src="/bahati.png" alt="Team meeting" />
          <div className="img-overlay"></div>
        </div>
        <div className="img-wrap" data-reveal data-delay="2">
          <img src="/bahati.png" alt="Brainstorming session" />
          <div className="img-overlay"></div>
        </div>
      </div>

      {/* ===== VALUES ===== */}
      <section id="about-values">
        <div className="label" data-reveal>
          <div className="label-line"></div>
          <span className="label-text">Our Values</span>
        </div>
        <h2 className="title" data-reveal data-delay="1">
          Principles that <em>guide</em> every decision
        </h2>
        <div className="values-grid">
          <div className="val-card" data-reveal>
            <span className="val-icon"><LuTarget size={24} strokeWidth={1.5} /></span>
            <div className="val-title">Precision Over Speed</div>
            <p className="val-text">
              We take the time to understand before we act. Rushing to solutions without
              understanding problems is how technology projects fail. Our discovery phase is
              non‑negotiable.
            </p>
          </div>
          <div className="val-card" data-reveal data-delay="1">
            <span className="val-icon"><LuHandshake size={24} strokeWidth={1.5} /></span>
            <div className="val-title">Radical Transparency</div>
            <p className="val-text">
              No hidden costs, no scope surprises, no ego. We communicate honestly – including
              when things are difficult – because trust is the foundation of every partnership.
            </p>
          </div>
          <div className="val-card" data-reveal data-delay="2">
            <span className="val-icon"><LuGlobe size={24} strokeWidth={1.5} /></span>
            <div className="val-title">African Excellence</div>
            <p className="val-text">
              We believe the next generation of globally significant technology companies will
              come from Africa. We are proud to be part of building that future, from Arusha
              outward.
            </p>
          </div>
          <div className="val-card" data-reveal>
            <span className="val-icon"><LuRecycle size={24} strokeWidth={1.5} /></span>
            <div className="val-title">Longevity by Design</div>
            <p className="val-text">
              We build for the long term. Systems designed to be maintained, extended, and
              evolved – not rebuilt every two years. Our clients' investment compounds over
              time.
            </p>
          </div>
          <div className="val-card" data-reveal data-delay="1">
            <span className="val-icon"><LuLock size={24} strokeWidth={1.5} /></span>
            <div className="val-title">Security First</div>
            <p className="val-text">
              Security is never an afterthought. It is baked into our architecture from line
              one. In our first year, we have maintained a perfect security record across all
              client environments.
            </p>
          </div>
          <div className="val-card" data-reveal data-delay="2">
            <span className="val-icon"><LuChartNoAxesColumnIncreasing size={24} strokeWidth={1.5} /></span>
            <div className="val-title">Outcome Obsessed</div>
            <p className="val-text">
              We don't measure success in lines of code or features shipped. We measure it in
              business outcomes – cost savings, revenue generated, uptime improved, processes
              transformed.
            </p>
          </div>
        </div>
      </section>

      {/* ===== NUMBERS ===== */}
      <div id="about-numbers">
        <div className="numbers-band">
          <div className="nb" data-reveal>
            <span className="nb-val">4+</span>
            <span className="nb-label">Years of Experience</span>
            <p className="nb-desc">
              Our leadership team brings decades of collective IT expertise across Africa
            </p>
          </div>
          <div className="nb" data-reveal data-delay="1">
            <span className="nb-val">30+</span>
            <span className="nb-label">Expert Consultants</span>
            <p className="nb-desc">
              Specialists in engineering, security, data, and strategy, based in Tanzania
            </p>
          </div>
          <div className="nb" data-reveal data-delay="2">
            <span className="nb-val">100%</span>
            <span className="nb-label">Client Satisfaction</span>
            <p className="nb-desc">
              All our clients would recommend us – a track record we are proud of
            </p>
          </div>
          <div className="nb" data-reveal data-delay="3">
            <span className="nb-val">99.7%</span>
            <span className="nb-label">Uptime Delivered</span>
            <p className="nb-desc">
              For managed clients since our inception – reliability you can count on
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}