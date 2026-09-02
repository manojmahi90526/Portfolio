import profileImg from '../assets/profile.jpg'

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-section__glow-1" aria-hidden="true" />
      <div className="hero-section__glow-2" aria-hidden="true" />
      
      <div className="hero-section__content">
        <div className="hero-section__badge">
          <span className="hero-section__badge-dot" />
          <span className="hero-section__badge-text">Available for Opportunities</span>
        </div>

        <div className="hero-section__image-container">
          <div className="hero-section__image-halo" aria-hidden="true" />
          <div className="hero-section__image-wrapper">
            <img src={profileImg} alt="C.JANI MANOJ" className="hero-section__image" />
          </div>
        </div>

        <h1 className="hero-section__greeting">
          Hi, I&apos;m <span className="gradient-text">C.JANI MANOJ</span>
        </h1>
        <p className="hero-section__role">
          Full Stack Developer <span className="hero-section__role-divider">&bull;</span> UI/UX &amp; Cloud Enthusiast
        </p>

        <p className="hero-section__tagline">
          Crafting high-performance, scalable web applications with clean architecture and intuitive user experiences.
        </p>

        <div className="hero-section__actions">
          <button
            className="btn btn--primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>View Featured Work</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
          <button
            className="btn btn--outline"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Get In Touch</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>

        <div className="hero-section__scroll" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
          <span className="hero-section__scroll-text">Explore Portfolio</span>
          <div className="hero-section__scroll-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
