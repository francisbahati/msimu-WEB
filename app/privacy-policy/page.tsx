import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="page">
      {/* ===== HERO ===== */}
      <div className="page-hero">
        <div className="page-hero-bg">
          <img src="/bahati.png" alt="Privacy" />
          <div className="page-hero-vignette"></div>
        </div>
        <div className="page-hero-inner">
          <div className="ph-num">LEGAL / PRIVACY</div>
          <div className="label" data-reveal>
            <div className="label-line"></div>
            <span className="label-text">Privacy Policy</span>
          </div>
          <h2 className="title" data-reveal data-delay="1">
            Your data, <em>your rights.</em>
          </h2>
          <p className="subtitle" data-reveal data-delay="2">
            At Msimu IT Consulting, we take your privacy seriously. This policy explains how
            we collect, use, and protect your personal information.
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
            1. Who We Are
          </h3>
          <p>
            Msimu IT Consulting (referred to as "we", "us", or "our") is a technology consultancy
            headquartered in Arusha, Tanzania. We provide IT advisory, software development,
            cybersecurity, and managed services to clients across East Africa and beyond.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            2. Information We Collect
          </h3>
          <p>We may collect the following types of personal data:</p>
          <ul style={{ margin: '1rem 0 1.5rem 1.5rem', listStyleType: 'disc' }}>
            <li><strong>Contact details:</strong> name, email address, phone number, company name</li>
            <li><strong>Project information:</strong> details you provide through our contact forms or during consultations</li>
            <li><strong>Technical data:</strong> IP address, browser type, device information when you visit our website</li>
            <li><strong>Communication data:</strong> records of correspondence with us</li>
          </ul>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            3. How We Use Your Information
          </h3>
          <p>We use your data for the following purposes:</p>
          <ul style={{ margin: '1rem 0 1.5rem 1.5rem', listStyleType: 'disc' }}>
            <li>To respond to enquiries and provide the services you request</li>
            <li>To manage our relationship with you and improve our offerings</li>
            <li>To send you relevant updates, newsletters, or marketing materials (only with your consent)</li>
            <li>To comply with legal and regulatory obligations</li>
          </ul>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            4. Legal Basis for Processing
          </h3>
          <p>
            We process your personal data only when we have a lawful basis to do so – typically
            because you have given us consent, we need to fulfil a contract with you, or we have
            a legitimate interest in processing your data (e.g., for our own legitimate business
            purposes, provided your rights do not override those interests).
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            5. Data Sharing and Transfers
          </h3>
          <p>
            We do not sell, rent, or trade your personal information. We may share your data
            with trusted third‑party service providers (e.g., cloud hosting, email platforms)
            who assist us in delivering our services – but they are bound by confidentiality
            and may only use your data for the specific purposes we instruct.
          </p>
          <p>
            We may also disclose your information if required by law, or to protect the rights,
            property, or safety of Msimu IT Consulting, our clients, or others.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            6. Data Security
          </h3>
          <p>
            We implement industry‑standard security measures – including encryption, access
            controls, and regular security audits – to protect your personal data against
            unauthorised access, alteration, disclosure, or destruction. However, no method
            of transmission over the internet is 100% secure, and we cannot guarantee absolute
            security.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            7. Your Rights
          </h3>
          <p>Under applicable data protection laws, you have the right to:</p>
          <ul style={{ margin: '1rem 0 1.5rem 1.5rem', listStyleType: 'disc' }}>
            <li><strong>Access:</strong> request a copy of the personal data we hold about you</li>
            <li><strong>Rectification:</strong> correct inaccurate or incomplete data</li>
            <li><strong>Erasure:</strong> request deletion of your data in certain circumstances</li>
            <li><strong>Restriction:</strong> limit how we use your data</li>
            <li><strong>Object:</strong> object to our processing of your data</li>
            <li><strong>Data portability:</strong> receive your data in a structured, commonly used format</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at <strong>info@msimu.tech</strong>.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            8. Cookies
          </h3>
          <p>
            Our website uses cookies to enhance your experience and to analyse traffic. You can
            control cookie preferences through your browser settings. For more details, see our
            Cookie Policy (which can be provided on request).
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            9. Children's Privacy
          </h3>
          <p>
            Our services are not directed at individuals under the age of 16. We do not
            knowingly collect personal data from children. If you believe we have inadvertently
            collected such data, please contact us and we will delete it.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            10. Changes to This Policy
          </h3>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on
            this page, and we will indicate the effective date at the top. We encourage you to
            review this policy periodically.
          </p>

          <h3 style={{ color: 'var(--gold)', fontFamily: 'var(--ff-display)', fontSize: '1.3rem', marginTop: '2.5rem', marginBottom: '0.8rem' }}>
            11. Contact Us
          </h3>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy,
            please reach out to us:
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