import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')

    try {
      const res = await fetch('https://formsubmit.co/ajax/manojmahi6244@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      if (res.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSubmitted(false), 6000)
      } else {
        setError('Failed to send message. Please try again.')
      }
    } catch {
      setError('Network connection error. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-section__glow" aria-hidden="true" />
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact-section__subtitle">
        Have an exciting project, freelance opportunity, or just want to connect? Let&apos;s build something great together.
      </p>

      <div className="contact-section__container">
        <div className="contact-info-cards">
          <div className="contact-info-card">
            <div className="contact-info-card__icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#6366f1' }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div>
              <span className="contact-info-card__label">Email</span>
              <a href="mailto:manojmahi6244@gmail.com" className="contact-info-card__value">
                manojmahi6244@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-card__icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <span className="contact-info-card__label">Response Time</span>
              <span className="contact-info-card__value">Within 24 Hours</span>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-card__icon" style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#ec4899' }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <span className="contact-info-card__label">Location</span>
              <span className="contact-info-card__value">Open to Remote &amp; Global</span>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          {submitted ? (
            <div className="contact-section__success">
              <div className="contact-section__success-icon">✨</div>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. I&apos;ll get back to your email shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Alex Johnson"
                />
              </div>

              <div className="contact-form__group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="e.g. alex@example.com"
                />
              </div>

              <div className="contact-form__group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell me about your project, timeline, or inquiries..."
                />
              </div>

              {error && <p className="contact-form__error">{error}</p>}

              <button type="submit" className="btn btn--primary btn--full" disabled={sending}>
                {sending ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
