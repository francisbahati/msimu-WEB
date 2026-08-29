import Link from 'next/link'
import Image from 'next/image'
import { FaGoogle } from 'react-icons/fa'
import {
  LuCode,
  LuShield,
  LuTarget,
  LuChartNoAxesColumnIncreasing,
  LuSearch,
  LuMonitor,
  LuGlobe,
  LuLock
} from 'react-icons/lu'

export default function Home() {
  return (
    <div className="page">
      {/* ===== HERO SECTION ===== */}
      <section id="home-hero">
        <video autoPlay muted loop className="hero-video">
          <source src="/herovideo.mp4" type="video/mp4" />
        </video>

        <div className="hero-grid"></div>
        <div className="hero-float-num">10</div>

        <div className="hero-overlay-text">ARUSHA · TANZANIA · 2022</div>

        <div className="hero-content-wrapper">
          <div className="home-hero-left">
            <div className="hero-tag" data-reveal>
              <div className="hero-dot"></div>
              <span className="hero-tag-text">Est. 2022 · Arusha - Tanzania</span>
            </div>

            <h1 className="hero-h" data-reveal data-delay="1">
              IT Consulting that <br /> <em>moves</em>
              <br />
              your business
              <br />
              forward.
            </h1>

            <p className="hero-p" data-reveal data-delay="2">
              Partnering with organizations to design, build, and manage secure, scalable technology solutions that power innovation and long-term success.
            </p>

            <div className="hero-btns" data-reveal data-delay="3">
              <Link href="/cases" className="btn btn-gold">
                <span>View Our Work</span>
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Book a Consultation
              </Link>
            </div>

            <div className="hero-stats" data-reveal data-delay="4">
              <div>
                <div className="hs-num">4+</div>
                <div className="hs-label">Years in Business</div>
              </div>
              <div>
                <div className="hs-num">50+</div>
                <div className="hs-label">Projects Delivered</div>
              </div>
              <div>
                <div className="hs-num">90%</div>
                <div className="hs-label">Client Retention</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TICKER ===== */}
      <div className="ticker-wrap">
        <div className="ticker-inner">
          <span className="ti">Wingapro Tanzania</span>
          <span className="ti">Msimu Stationary</span>
          <span className="ti">Liontrack Safari</span>
          <span className="ti">Beyond The World Safaris</span>
          <span className="ti">Dulkan Graphics</span>
          <span className="ti">MDH</span>
          <span className="ti">Smart Generation Company</span>
          <span className="ti">Msimu school Management System</span>
          <span className="ti">Eripoto Foundation</span>
          <span className="ti">Wingapro Tanzania</span>
          <span className="ti">Msimu Stationary</span>
          <span className="ti">Liontrack Safari</span>
          <span className="ti">Beyond The World Safaris</span>
          <span className="ti">Dulkan Graphics</span>
          <span className="ti">MDH</span>
          <span className="ti">Smart Generation Company</span>
          <span className="ti">Msimu school Management System</span>
          <span className="ti">Eripoto Foundation</span>
          <span className="ti">Wingapro Tanzania</span>
          <span className="ti">Msimu Stationary</span>
          <span className="ti">Liontrack Safari</span>
          <span className="ti">Beyond The World Safaris</span>
          <span className="ti">Dulkan Graphics</span>
          <span className="ti">MDH</span>
          <span className="ti">Smart Generation Company</span>
          <span className="ti">Msimu school Management System</span>
          <span className="ti">Eripoto Foundation</span>
          <span className="ti">Hillu.co.tz</span>
        </div>
      </div>

      {/* ===== SERVICES SECTION ===== */}
      <section id="home-services">
        <div className="services-header">
          <div>
            <div className="label" data-reveal>
              <div className="label-line"></div>
              <span className="label-text">What We Do</span>
            </div>
            <h2 className="title" data-reveal data-delay="1">
              Comprehensive IT solutions engineered for <br /> <em>enterprise excellence</em>
            </h2>
          </div>
        </div>

        <div className="home-svc-grid">
          {/* 1. Custom Software Development */}
          <Link href="/services" className="hsvc" data-reveal>
            <div className="hsvc-bar"></div>
            <div className="hsvc-num">01</div>
            <span className="hsvc-icon">
              <LuCode size={28} strokeWidth={1.5} />
            </span>
            <div className="hsvc-title">Custom Software Development</div>
            <p className="hsvc-text">
              Build powerful custom software, business management systems, web platforms, and mobile applications designed to simplify your processes, improve efficiency, automate daily operations, and help your business grow with scalable digital solutions.
            </p>
            <span className="hsvc-link">Explore →</span>
          </Link>

          {/* 2. Cybersecurity & Compliance */}
          <Link href="/services" className="hsvc" data-reveal data-delay="1">
            <div className="hsvc-bar"></div>
            <div className="hsvc-num">02</div>
            <span className="hsvc-icon">
              <LuShield size={28} strokeWidth={1.5} />
            </span>
            <div className="hsvc-title">Cybersecurity &amp; Compliance</div>
            <p className="hsvc-text">
              Protect your business with advanced cybersecurity solutions, including security assessments, data protection, risk management, compliance support, and continuous monitoring to prevent cyber threats and keep your systems secure.
            </p>
            <span className="hsvc-link">Explore →</span>
          </Link>

          {/* 3. IT Strategy & Transformation */}
          <Link href="/services" className="hsvc" data-reveal data-delay="2">
            <div className="hsvc-bar"></div>
            <div className="hsvc-num">03</div>
            <span className="hsvc-icon">
              <LuTarget size={28} strokeWidth={1.5} />
            </span>
            <div className="hsvc-title">IT Strategy &amp; Transformation</div>
            <p className="hsvc-text">
              Develop a strong technology strategy that aligns IT with your business goals through digital transformation, technology planning, system improvements, and smart investments that drive efficiency and long-term growth.
            </p>
            <span className="hsvc-link">Explore →</span>
          </Link>

          {/* 4. IT Infrastructure & Support Services */}
          <Link href="/services/managed-it" className="hsvc" data-reveal data-delay="3">
            <div className="hsvc-bar"></div>
            <div className="hsvc-num">04</div>
            <span className="hsvc-icon">
              <LuMonitor size={28} strokeWidth={1.5} />
            </span>
            <div className="hsvc-title">
              IT Infrastructure &amp; Support Services
            </div>
            <p className="hsvc-text">
              We design, deploy, manage, and maintain reliable IT infrastructure while providing responsive on-site and remote technical support. From servers and networks to hardware maintenance, troubleshooting, system monitoring, and user assistance, we keep your technology secure, efficient, and running at its best.
            </p>
            <span className="hsvc-link">Explore →</span>
          </Link>

          {/* 5. Search Engine Optimization */}
          <Link href="/services/seo" className="hsvc" data-reveal data-delay="1">
            <div className="hsvc-bar"></div>
            <div className="hsvc-num">05</div>
            <span className="hsvc-icon">
              <LuChartNoAxesColumnIncreasing size={28} strokeWidth={1.5} />
            </span>
            <div className="hsvc-title">Search Engine Optimization</div>
            <p className="hsvc-text">
              Improve your online visibility with data-driven SEO strategies tailored for tourism, hospitality, e-commerce, healthcare, education, real estate, finance, and professional services. We help businesses increase search rankings, attract targeted customers, and convert online traffic into measurable growth.
            </p>
            <span className="hsvc-link">Explore →</span>
          </Link>

          {/* 6. System Auditing */}
          <Link href="/services/system-auditing" className="hsvc" data-reveal data-delay="2">
            <div className="hsvc-bar"></div>
            <div className="hsvc-num">06</div>
            <span className="hsvc-icon">
              <LuSearch size={28} strokeWidth={1.5} />
            </span>
            <div className="hsvc-title">System Auditing</div>
            <p className="hsvc-text">
              Our system auditing services provide a complete assessment of your IT infrastructure, software systems, networks, and operational processes to detect vulnerabilities, improve efficiency, strengthen security, and ensure your technology environment meets industry standards.
            </p>
            <span className="hsvc-link">Explore →</span>
          </Link>
        </div>
      </section>

      {/* ===== WHY MSIMU ===== */}
      <section id="home-why">
        <div className="why-img-stack" data-reveal="left">
          <div className="why-img-main img-wrap">
            <Image src="/bahati.png" alt="Team collaboration" width={600} height={480} />
            <div className="img-overlay"></div>
          </div>
          <div className="why-img-sec img-wrap">
            <Image src="/bahati.png" alt="Developer coding" width={400} height={390} />
            <div className="img-overlay"></div>
          </div>
          <div className="why-badge">
            <span className="why-badge-num">4+</span>
            <span className="why-badge-text">Years of Trust</span>
          </div>
        </div>
        <div data-reveal="right">
          <div className="label">
            <div className="label-line"></div>
            <span className="label-text">Why Msimu IT Consulting</span>
          </div>
          <h2 className="title">Building secure, scalable, and intelligent <em>digital solutions that move businesses forward</em></h2>
          <p className="subtitle">
            Founded in Arusha in 2022, we deliver innovative IT solutions that help businesses across East Africa and beyond grow, adapt, and succeed in the digital era. Our work is driven by technical excellence, innovation, and a commitment to delivering reliable technology solutions.
          </p>
          <div className="why-features">
            <div className="why-feat">
              <div className="wf-icon">
                <LuGlobe size={22} strokeWidth={1.5} />
              </div>
              <div>
                <div className="wf-title">East African Technology Expertise</div>
                <p className="wf-text">
                  We understand the unique technology needs of businesses across East Africa. By combining regional insight with globally recognized best practices, we deliver practical, scalable, and reliable IT solutions.
                </p>
              </div>
            </div>
            <div className="why-feat">
              <div className="wf-icon">
                <LuLock size={22} strokeWidth={1.5} />
              </div>
              <div>
                <div className="wf-title">Security-First Approach</div>
                <p className="wf-text">
                  Security is at the core of everything we do. From software development to IT infrastructure and cybersecurity services, we build solutions that help protect your business, data, and digital operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOME CASES ===== */}
      <section id="home-cases">
        <div className="cases-header">
          <div>
            <div className="label" data-reveal>
              <div className="label-line"></div>
              <span className="label-text">Case Studies</span>
            </div>
            <h2 className="title" data-reveal data-delay="1">
              Results that <em>speak louder</em>
            </h2>
          </div>
          <Link href="/cases" className="arrow-btn" data-reveal>
            View all projects →
          </Link>
        </div>
        <div className="hcase-grid">
          <Link href="/cases" className="hcase" data-reveal>
            <div className="hcase-img">
              <Image src="/bahati.png" alt="Banking" width={600} height={375} />
            </div>
            <div className="hcase-body">
              <div className="hcase-ind">Software Development</div>
              <div className="hcase-title">
                Why Every Growing Business Needs Custom Software
              </div>
              <p className="hcase-text">
                As businesses grow, manual processes and generic software often become barriers to efficiency. Custom software is designed around your unique workflows, helping automate operations, improve productivity, reduce costs, and provide the flexibility to scale as your business expands.
              </p>
              <div className="hcase-stat">
                <div className="hcase-val">70%</div>
                <div className="hcase-desc">Increase in operational efficiency and driving more leads to your business.</div>
              </div>
            </div>
          </Link>
          <Link href="/cases" className="hcase" data-reveal data-delay="1">
            <div className="hcase-img">
              <Image src="/bahati.png" alt="Energy" width={600} height={375} />
            </div>
            <div className="hcase-body">
              <div className="hcase-ind">IT Infrastructure</div>
              <div className="hcase-title">
                Backup and Disaster Recovery Guide
              </div>
              <p className="hcase-text">
                Unexpected events such as cyberattacks, hardware failures, or accidental data loss can disrupt business operations. A reliable backup and disaster recovery strategy ensures your critical data is protected, systems can be restored quickly, and your business continues operating with minimal downtime.
              </p>
              <div className="hcase-stat">
                <div className="hcase-val">24/7</div>
                <div className="hcase-desc">Continuous data protection and disaster preparedness</div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="home-testi">
        <div>
          <div className="label" style={{ justifyContent: 'center' }} data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Client Voices</span>
          </div>
          <h2 className="title" style={{ textAlign: 'center' }} data-reveal data-delay="1">
            What our partners <em>say</em>
          </h2>
        </div>

        {/* ===== GOOGLE REVIEWS BANNER ===== */}
        <div className="google-reviews-banner" data-reveal data-delay="2">
          <div className="google-reviews-inner">
            <div className="google-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              <span className="google-rating">5.0</span>
            </div>
            <p className="google-reviews-text">
              See what our clients say on Google
            </p>
            <div className="google-reviews-btns">
              <a 
                href="https://search.google.com/local/reviews?placeid=YOUR_PLACE_ID" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                <FaGoogle size={18} />
                <span>View Reviews</span>
              </a>
              <a 
                href="https://search.google.com/local/reviews?placeid=YOUR_PLACE_ID" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Leave a Review
              </a>
            </div>
          </div>
        </div>

        {/* ===== TESTIMONIALS MARQUEE ===== */}
        <div className="testi-marquee-wrap">
          <div className="testi-marquee">
            {/* FIRST SET */}
            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                Msimu IT understood our business needs and provided a solution that improved our operations. Their system helped us manage our work better, reduce manual processes, and improve overall productivity.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">JM</div>
                <div>
                  <div className="tcard-name">Juma Mwinyi</div>
                  <div className="tcard-co">COO, Downstream Energy Group</div>
                </div>
              </div>
            </div>

            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                We have worked with different technology providers, but Msimu IT stands out because they take time to understand our business needs before creating solutions. Their ability to connect technology with our daily operations made a big difference.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">FM</div>
                <div>
                  <div className="tcard-name">Fravia Baraka</div>
                  <div className="tcard-co">CEO, Beyond the world safaris</div>
                </div>
              </div>
            </div>

            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                Their technical proficiency and integrity gave us complete confidence throughout an exceptionally complex migration. Every milestone was achieved on schedule, every challenge addressed with professionalism. Truly exceptional partners.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">AK</div>
                <div>
                  <div className="tcard-name">Abdul Khamis</div>
                  <div className="tcard-co">Director of ICT, Arusha</div>
                </div>
              </div>
            </div>

            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                From day one, the Msimu team immersed themselves in our workflows. We did not simply write code — they solved operational challenges with ingenuity and remarkable speed.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">SL</div>
                <div>
                  <div className="tcard-name">Sarah Lema</div>
                  <div className="tcard-co">VP Technology, National Hospital Group</div>
                </div>
              </div>
            </div>

            {/* SECOND SET (DUPLICATE) */}
            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                Msimu IT understood our business needs and provided a solution that improved our operations. Their system helped us manage our work better, reduce manual processes, and improve overall productivity.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">JM</div>
                <div>
                  <div className="tcard-name">Juma Mwinyi</div>
                  <div className="tcard-co">COO, Downstream Energy Group</div>
                </div>
              </div>
            </div>

            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                We have worked with different technology providers, but Msimu IT stands out because they take time to understand our business needs before creating solutions. Their ability to connect technology with our daily operations made a big difference.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">FM</div>
                <div>
                  <div className="tcard-name">Fravia Baraka</div>
                  <div className="tcard-co">CEO, Beyond the world safaris</div>
                </div>
              </div>
            </div>

            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                Their technical proficiency and integrity gave us complete confidence throughout an exceptionally complex migration. Every milestone was achieved on schedule, every challenge addressed with professionalism. Truly exceptional partners.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">AK</div>
                <div>
                  <div className="tcard-name">Abdul Khamis</div>
                  <div className="tcard-co">Director of ICT, Arusha</div>
                </div>
              </div>
            </div>

            <div className="tcard">
              <div className="tcard-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <p className="tcard-q">
                From day one, the Msimu team immersed themselves in our workflows. They didn't simply write code — they solved operational challenges with ingenuity and remarkable speed.
              </p>
              <div className="tcard-auth">
                <div className="tcard-av">SL</div>
                <div>
                  <div className="tcard-name">Sarah Lema</div>
                  <div className="tcard-co">VP Technology, National Hospital Group</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section id="home-cta">
        <div className="hcta-bg">
          <Image src="/bahati.png" alt="Arusha skyline" width={1920} height={1080} />
          <div className="hcta-grad"></div>
        </div>
        <div className="hcta-inner">
          <div className="label" style={{ justifyContent: 'left' }} data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Let's Work Together</span>
          </div>
          <h2 className="hcta-title" data-reveal data-delay="1">
            Ready to create something
            <br />
            that <em>endures?</em>
          </h2>
          <p className="hcta-sub" data-reveal data-delay="2">
            Whether you have a detailed project brief or simply a challenge worth tackling, we would love to hear from you. There is no cost for the first conversation.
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
              <span>Schedule a Discovery Call</span>
            </Link>
            <Link href="/about" className="btn btn-ghost">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}