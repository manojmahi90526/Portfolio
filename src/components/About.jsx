const About = () => {
  const highlights = [
    { title: 'Full Stack Engineering', desc: 'End-to-end architectures from React frontends to scalable Java/Node backends.' },
    { title: 'Modern UI/UX & Motion', desc: 'Intuitive, fluid interfaces designed with precision micro-interactions.' },
    { title: 'Cloud & Database Design', desc: 'Robust data modeling with SQL, MongoDB, and modern cloud platforms.' },
  ]

  return (
    <section id="about" className="about-section">
      <div className="about-section__container">
        <h2 className="section-title">About Me</h2>

        <div className="about-section__grid">
          <div className="about-section__narrative">
            <h3 className="about-section__tagline">
              Turning complex concepts into <span className="gradient-text">effortless digital experiences</span>.
            </h3>
            <p>
              I&apos;m a passionate Full Stack Developer with strong expertise in building scalable, modern web applications.
              I thrive at the intersection of robust backend engineering and pixel-perfect interactive design.
            </p>
            <p>
              With a deep focus on speed, clean code, accessibility, and intuitive user experiences, I deliver high-quality
              software that solves real-world challenges.
            </p>

            <div className="about-section__highlights">
              {highlights.map((item, idx) => (
                <div key={idx} className="about-highlight-item">
                  <div className="about-highlight-item__bullet" />
                  <div>
                    <h4 className="about-highlight-item__title">{item.title}</h4>
                    <p className="about-highlight-item__desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-section__stats">
            <div className="stat-card">
              <div className="stat-card__glow" />
              <span className="stat-card__number">3+</span>
              <span className="stat-card__label">Years Experience</span>
              <span className="stat-card__sublabel">Building web software</span>
            </div>
            <div className="stat-card">
              <div className="stat-card__glow" />
              <span className="stat-card__number">20+</span>
              <span className="stat-card__label">Projects Completed</span>
              <span className="stat-card__sublabel">Full stack &amp; UI applications</span>
            </div>
            <div className="stat-card">
              <div className="stat-card__glow" />
              <span className="stat-card__number">7+</span>
              <span className="stat-card__label">Certifications</span>
              <span className="stat-card__sublabel">Recognized credentials</span>
            </div>
            <div className="stat-card stat-card--accent">
              <div className="stat-card__glow" />
              <span className="stat-card__number">100%</span>
              <span className="stat-card__label">Commitment</span>
              <span className="stat-card__sublabel">To clean code &amp; quality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
