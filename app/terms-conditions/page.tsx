import Link from 'next/link'

export default function TermsConditions() {
  return (
    <div className="page">
      {/* ===== HERO ===== */}
      <div className="page-hero">
        <div className="page-hero-bg">
          <img src="/bahati.png" alt="Terms & Conditions" />
          <div className="page-hero-vignette"></div>
        </div>
        <div className="page-hero-inner">
          <div className="ph-num">LEGAL / TERMS</div>
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Terms & Conditions</span>
          </div>
          <h2 className="title" data-reveal data-delay="1">
            Our commitment <br />
            <em>to fairness.</em>
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            By using our website and services, you agree to the following terms. Please read
            them carefully.
          </p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <section style={{ padding: '60px 5% 120px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ color: 'var(--ash2)', lineHeight: '1.8', fontSize: '0.95rem' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            <strong>Effective Date:</strong> 1 January 2022
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            1. Acceptance of Terms
          </h3>
          <p>
            By accessing this website (the "Site") or using any of the services provided by
            Msimu IT Consulting ("we", "us", or "our"), you agree to be bound by these Terms
            & Conditions (the "Terms"). If you do not agree, please do not use the Site or
            our services.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            2. Services and Scope
          </h3>
          <p>
            Msimu IT Consulting offers IT advisory, software development, cybersecurity,
            managed IT, and related professional services. Specific services will be agreed
            upon in separate Statements of Work or service agreements. These Terms govern
            your use of the Site and any interactions prior to formal engagement; they do
            not replace or override any signed contracts.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            3. Intellectual Property
          </h3>
          <p>
            All content on the Site – including text, graphics, logos, images, software, and
            other materials – is the property of Msimu IT Consulting or its licensors and is
            protected by copyright, trademark, and other intellectual property laws. You may
            not reproduce, modify, distribute, or republish any content without our prior
            written consent.
          </p>
          <p>
            Any code, designs, or deliverables created for you under a service engagement
            will be governed by the specific terms of that engagement. Unless otherwise agreed,
            we retain ownership of our pre‑existing intellectual property and tools.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            4. User Conduct
          </h3>
          <p>When using the Site, you agree not to:</p>
          <ul style={{ margin: '1rem 0 1.5rem 1.5rem', listStyleType: 'disc' }}>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe the rights of others</li>
            <li>Transmit any harmful, malicious, or offensive material</li>
            <li>Attempt to gain unauthorised access to the Site or its underlying systems</li>
            <li>Interfere with the operation or security of the Site</li>
          </ul>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            5. Third-Party Links
          </h3>
          <p>
            The Site may contain links to third‑party websites. We do not endorse or assume
            responsibility for the content, privacy policies, or practices of any third‑party
            sites. You access them at your own risk.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            6. Disclaimer of Warranties
          </h3>
          <p>
            The Site and all information, content, and services provided on or through the
            Site are provided "as is" and "as available" without warranties of any kind,
            either express or implied. We do not warrant that the Site will be uninterrupted,
            error‑free, or free of viruses or other harmful components. We disclaim all
            warranties, including but not limited to the implied warranties of merchantability,
            fitness for a particular purpose, and non‑infringement.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            7. Limitation of Liability
          </h3>
          <p>
            To the fullest extent permitted by law, Msimu IT Consulting shall not be liable
            for any indirect, incidental, special, consequential, or punitive damages arising
            out of or in connection with your use of the Site or our services – even if we
            have been advised of the possibility of such damages. Our total liability to you
            for any claim arising from these Terms shall not exceed the amount you paid to us
            (if any) for the relevant services.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            8. Indemnification
          </h3>
          <p>
            You agree to indemnify, defend, and hold harmless Msimu IT Consulting and its
            officers, directors, employees, and agents from and against any claims, liabilities,
            damages, losses, and expenses (including reasonable legal fees) arising from your
            breach of these Terms or your violation of any law or the rights of a third party.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            9. Governing Law and Jurisdiction
          </h3>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of
            the United Republic of Tanzania, without regard to its conflict of law principles.
            Any disputes arising under these Terms shall be subject to the exclusive jurisdiction
            of the courts of Arusha, Tanzania.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            10. Modifications
          </h3>
          <p>
            We reserve the right to update or revise these Terms at any time. Any changes will
            be effective immediately upon posting. Your continued use of the Site after
            modifications constitutes your acceptance of the updated Terms.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            11. Entire Agreement
          </h3>
          <p>
            These Terms constitute the entire agreement between you and Msimu IT Consulting
            regarding your use of the Site, superseding any prior agreements or understandings.
            If any provision of these Terms is held to be invalid or unenforceable, the
            remaining provisions shall remain in full force and effect.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            12. Contact Us
          </h3>
          <p>
            If you have any questions about these Terms, please contact us at:
          </p>
          <p style={{ marginTop: '0.5rem' }}>
            <strong>Msimu IT Consulting</strong><br />
            Arusha, Tanzania<br />
            Email: info@msimu.tech<br />
            Phone: +255 743 115 286
          </p>
        </div>

        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <Link href="/" className="arrow-btn">
            ← Back to Home
          </Link>
        </div>
      </section>
    </div>
  )
}