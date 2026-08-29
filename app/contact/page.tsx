'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Contact() {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    customService: '',
    brief: '',
  })
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, boolean> = {}
    if (!formData.fname.trim()) newErrors.fname = true
    if (!formData.lname.trim()) newErrors.lname = true
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = true
    if (!formData.company.trim()) newErrors.company = true
    if (!formData.service) newErrors.service = true
    if (formData.service === 'Other' && !formData.customService.trim()) {
      newErrors.customService = true
    }
    if (formData.brief.trim().length < 10) newErrors.brief = true

    if (Object.keys(newErrors).length) {
      setErrors(newErrors)
      return
    }

    setSubmitted(true)
  }

  return (
    <div className="page">
      <div id="contact-wrap">
        <div className="contact-left">
          <div className="contact-left-bg">
            <img src="/bahati.png" alt="Arusha city" />
          </div>
          <div className="contact-left-inner">
            <div className="label" data-reveal>
              <div className="label-line"></div>
              <span className="label-text">Get in Touch</span>
            </div>
            <h2 className="title" data-reveal data-delay="1" style={{ fontSize: '2.4rem' }}>
              Let's start a <em>conversation.</em>
            </h2>
            <p
              style={{
                fontSize: '0.9rem',
                color: 'var(--ash2)',
                fontWeight: 300,
                lineHeight: 1.75,
                marginBottom: '2.5rem',
              }}
              data-reveal
              data-delay="2"
            >
              Whether you have a fully-formed brief or just a challenge worth solving, we'd
              like to hear from you. The first conversation is always free and carries no
              obligation.
            </p>
            <div className="cd" data-reveal>
              <div className="cd-ico">📍</div>
              <div>
                <div className="cd-lbl">Head Office</div>
                <div className="cd-val">
                  Arusha, Tanzania
                  <br />
                  East Africa
                </div>
              </div>
            </div>
            <div className="cd" data-reveal data-delay="1">
              <div className="cd-ico">📞</div>
              <div>
                <div className="cd-lbl">Telephone</div>
                <div className="cd-val">+255 743 115 286</div>
              </div>
            </div>
            <div className="cd" data-reveal data-delay="2">
              <div className="cd-ico">✉</div>
              <div>
                <div className="cd-lbl">Email</div>
                <div className="cd-val">info@msimu.tech</div>
              </div>
            </div>
            <div className="cd" data-reveal data-delay="3">
              <div className="cd-ico">🕐</div>
              <div>
                <div className="cd-lbl">Business Hours</div>
                <div className="cd-val">
                  Mon – Fri, 8:00am – 6:00pm EAT
                  <br />
                  Emergency support: 24/7
                </div>
              </div>
            </div>
            <div className="contact-map-placeholder" data-reveal>
              <div className="map-grid-bg"></div>
              <div className="map-dot"></div>
              <span
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  fontFamily: 'var(--ff-mono)',
                  fontSize: '0.65rem',
                  color: 'var(--ash)',
                  letterSpacing: '1px',
                }}
              >
                ARUSHA · TANZANIA
              </span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Project Enquiry</span>
          </div>
          <h3
            style={{
              fontFamily: 'var(--ff-display)',
              fontSize: '1.6rem',
              color: 'var(--white)',
              marginBottom: '2rem',
            }}
            data-reveal
            data-delay="1"
          >
            Tell us about
            <br />
            your <em>project</em>
          </h3>
          <div className="cform" data-reveal data-delay="2">
            {submitted ? (
              <div className="form-success show">
                <span className="fs-icon">✓</span>
                <div className="fs-title">Message Received</div>
                <p className="fs-sub">
                  Thank you for reaching out. A member of our team will be in touch within 4–8
                  business hours.
                  <br />
                  <br />
                  In the meantime, feel free to explore our{' '}
                  <Link href="/cases" style={{ color: 'var(--gold)' }}>
                    case studies
                  </Link>{' '}
                  or{' '}
                  <Link href="/blog" style={{ color: 'var(--gold)' }}>
                    latest insights
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="fg">
                    <label>First Name</label>
                    <input
                      type="text"
                      name="fname"
                      placeholder="John"
                      value={formData.fname}
                      onChange={handleChange}
                      className={errors.fname ? 'form-error' : ''}
                    />
                    <span className={`field-err ${errors.fname ? 'show' : ''}`}>
                      Please enter your first name.
                    </span>
                  </div>
                  <div className="fg">
                    <label>Last Name</label>
                    <input
                      type="text"
                      name="lname"
                      placeholder="Doe"
                      value={formData.lname}
                      onChange={handleChange}
                      className={errors.lname ? 'form-error' : ''}
                    />
                    <span className={`field-err ${errors.lname ? 'show' : ''}`}>
                      Please enter your last name.
                    </span>
                  </div>
                </div>
                <div className="form-row">
                  <div className="fg">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'form-error' : ''}
                    />
                    <span className={`field-err ${errors.email ? 'show' : ''}`}>
                      Please enter a valid email address.
                    </span>
                  </div>
                  <div className="fg">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+255 743 115 286"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="fg">
                  <label>Company</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={handleChange}
                    className={errors.company ? 'form-error' : ''}
                  />
                  <span className={`field-err ${errors.company ? 'show' : ''}`}>
                    Please enter your company name.
                  </span>
                </div>
                <div className="fg">
                  <label>Service Required</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={errors.service ? 'form-error' : ''}
                  >
                    <option value="">Select a service...</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                    <option value="Cybersecurity & Compliance">Cybersecurity & Compliance</option>
                    <option value="IT Strategy & Transformation">IT Strategy & Transformation</option>
                    <option value="IT Support Services">IT Support Services</option>
                    <option value="Search Engine Optimization">Search Engine Optimization</option>
                    <option value="System Auditing">System Auditing</option>
                    <option value="IT Infrastructure & Managed IT">IT Infrastructure & Managed IT</option>
                    <option value="Other">Other (please specify below)</option>
                  </select>
                  <span className={`field-err ${errors.service ? 'show' : ''}`}>
                    Please select a service.
                  </span>
                </div>

                {formData.service === 'Other' && (
                  <div className="fg">
                    <label>Specify Your Service</label>
                    <input
                      type="text"
                      name="customService"
                      placeholder="Describe the service you need..."
                      value={formData.customService}
                      onChange={handleChange}
                      className={errors.customService ? 'form-error' : ''}
                    />
                    <span className={`field-err ${errors.customService ? 'show' : ''}`}>
                      Please specify the service you require.
                    </span>
                  </div>
                )}

                <div className="fg">
                  <label>Project Brief</label>
                  <textarea
                    name="brief"
                    placeholder="Describe your challenge, goals, and any key timelines or constraints..."
                    value={formData.brief}
                    onChange={handleChange}
                    className={errors.brief ? 'form-error' : ''}
                  ></textarea>
                  <span className={`field-err ${errors.brief ? 'show' : ''}`}>
                    Please tell us a little about your project.
                  </span>
                </div>
                <button type="submit" className="submit-btn">
                  <span>Send Enquiry →</span>
                </button>
                <p
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--ash)',
                    marginTop: '1rem',
                    textAlign: 'center',
                  }}
                >
                  All submissions are treated with strict confidentiality. We typically respond
                  within 4–8 business hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}