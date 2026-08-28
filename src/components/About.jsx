const About = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      <div className="about-section__content">
        <p>
          I&apos;m a passionate Full Stack Developer with expertise in building modern web applications.
          I enjoy turning complex problems into simple, beautiful, and intuitive solutions.
        </p>
        <p>
          With a strong foundation in both frontend and backend technologies, I create seamless
          digital experiences that are fast, accessible, and user-friendly.
        </p>
        <div className="about-section__stats">
          <div className="stat-card">
            <span className="stat-card__number">3+</span>
            <span className="stat-card__label">Years Experience</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__number">20+</span>
            <span className="stat-card__label">Projects Completed</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__number">10+</span>
            <span className="stat-card__label">Happy Clients</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

