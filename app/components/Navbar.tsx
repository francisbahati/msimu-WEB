'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Case Studies', path: '/cases' },
  { name: 'Insights', path: '/blog' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isSolid, setIsSolid] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => {
      setIsSolid(window.scrollY > 40)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const toggleMobile = () => setMobileOpen(!mobileOpen)
  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <nav id="nav" className={isSolid ? 'solid' : ''}>
        <Link href="/" className="nav-logo">
          <div className="nav-logo-box">
            <img src="/msimu logo.webp" alt="Msimu IT Consulting Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div className="nav-brand">
            Msimu IT <b>Consulting</b>
          </div>
        </Link>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link href={item.path} className={pathname === item.path ? 'active' : ''}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
    
          <Link href="/contact" className="nav-cta-btn">
            <span>Start a Project</span>
          </Link>
        </div>

        <button
          className={`hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={toggleMobile}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div
        className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={closeMobile}
      ></div>
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <Link href="/" onClick={closeMobile}>
            <div className="nav-logo-box">
              <img src="/msimu logo.webp" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <span className="nav-brand">
              Msimu IT <b>Consulting</b>
            </span>
          </Link>
        </div>
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={pathname === item.path ? 'active' : ''}
                onClick={closeMobile}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-nav-footer">
          
          <Link href="/contact" className="mobile-nav-cta" onClick={closeMobile}>
            Start a Project
          </Link>
        </div>
      </div>
    </>
  )
}