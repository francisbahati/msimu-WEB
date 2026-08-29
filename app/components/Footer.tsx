import Link from 'next/link'

export default function Footer() {
  return (
    <footer>
      {/* Logo & Brand on top */}
      <div className="foot-logo-name">
        <Link href="/" className="foot-logo-link">
          <img src="/msimu logo.webp" alt="Msimu IT Consulting" className="foot-logo-img" />
          <span className="foot-brand-name">Msimu IT <b>Consulting</b></span>
        </Link>
      </div>

      <div className="foot-grid">
        {/* Services Column */}
        <div className="foot-col">
          <h4 className="foot-col-h">Services</h4>
          <ul className="foot-links">
            <li><Link href="/services">Custom Software</Link></li>
            <li><Link href="/services">Cybersecurity</Link></li>
            <li><Link href="/services">IT Strategy</Link></li>
            <li><Link href="/services" className="foot-more">More →</Link></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="foot-col">
          <h4 className="foot-col-h">Company</h4>
          <ul className="foot-links">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/cases">Case Studies</Link></li>
            <li><Link href="/blog">Insights</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="foot-col">
          <h4 className="foot-col-h">Contact</h4>
          <ul className="foot-links">
            <li><a href="https://wa.me/255743115286" target="_blank" rel="noopener noreferrer">+255 743 115 286</a></li>
            <li><a href="mailto:info@msimu.tech">info@msimu.tech</a></li>
            <li>Arusha, Tanzania</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="foot-bottom">
        <span className="foot-copy">© 2022 Msimu IT Consulting Ltd.</span>
        <div className="foot-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/tcra">TCRA Compliance</Link>
        </div>
      </div>
    </footer>
  )
}