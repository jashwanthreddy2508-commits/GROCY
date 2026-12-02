import { Link } from 'react-router-dom'

function Contact() {
  return (
    <main className="support-page contact-page">
      <header className="support-heading">
        <p className="support-eyebrow">We’d love to hear from you</p>
        <h1>Let’s start a <em>conversation.</em></h1>
        <p>Questions, ideas, or just want to say hello? Get in touch.</p>
      </header>

      <section className="contact-grid" aria-label="Contact information">
        <article className="contact-card">
          <span className="contact-icon" aria-hidden="true">01</span>
          <p className="contact-label">Email</p>
          <a href="mailto:Forma1889@gmail.com">Forma1889@gmail.com</a>
          <p className="contact-note">For questions and everything in between.</p>
        </article>

        <article className="contact-card">
          <span className="contact-icon" aria-hidden="true">02</span>
          <p className="contact-label">Call us</p>
          <a href="tel:+11234567890">+1 (123) 456-7890</a>
          <p className="contact-note">We’re here Monday–Friday, 9am–5pm.</p>
        </article>

        <article className="contact-card">
          <span className="contact-icon" aria-hidden="true">03</span>
          <p className="contact-label">Visit</p>
          <address>123 Main Street<br />City, State, ZIP</address>
          <p className="contact-note">We’d be glad to welcome you.</p>
        </article>
      </section>

      <p className="contact-help">
        Looking for a quick answer? <Link to="/help">Visit our help page <span aria-hidden="true">↗</span></Link>
      </p>
    </main>
  )
}

export default Contact
