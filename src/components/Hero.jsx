import profileImg from '../assets/profile.jpg'

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-section__content">
        <div className="hero-section__image-wrapper">
          <img src={profileImg} alt="C.JANI MANOJ" className="hero-section__image" />
        </div>
        <h1 className="hero-section__greeting">Hi, I&apos;m <span className="gradient-text">C.JANI MANOJ</span></h1>
        <p className="hero-section__role">Full Stack Developer</p>
        <p className="hero-section__tagline">
          I build modern, scalable web applications with clean code and great user experiences.
        </p>
        <div className="hero-section__actions">
          <button
            className="btn btn--primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
          </button>
          <button
            className="btn btn--outline"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </button>
        </div>
        <div className="hero-section__scroll">
          <span className="hero-section__scroll-text">Scroll Down</span>
          <div className="hero-section__scroll-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

