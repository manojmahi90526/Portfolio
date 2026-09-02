const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Full Stack Web App',
    description: 'A scalable full-stack e-commerce engine featuring secure authentication, payment gateway integration, dynamic cart state, and real-time inventory management.',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    iconColor: '#6366f1',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
    live: 'https://github.com/manojmahi90526',
    github: 'https://github.com/manojmahi90526',
  },
  {
    title: 'Task Management App',
    category: 'Productivity & Collaboration',
    description: 'An interactive collaborative task management system with real-time websocket synchronization, fluid drag-and-drop kanban boards, and team workflows.',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    iconColor: '#06b6d4',
    tags: ['React', 'TypeScript', 'Socket.io', 'PostgreSQL', 'Express'],
    live: 'https://github.com/manojmahi90526',
    github: 'https://github.com/manojmahi90526',
  },
  {
    title: 'AI Content Generator',
    category: 'Artificial Intelligence',
    description: 'A Next.js AI platform leveraging generative language models with customizable templates, rich text editing, rate limiting, and instant export capabilities.',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    iconColor: '#ec4899',
    tags: ['Next.js', 'OpenAI API', 'Tailwind CSS', 'Prisma', 'React'],
    live: 'https://github.com/manojmahi90526',
    github: 'https://github.com/manojmahi90526',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-section__container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="projects-section__subtitle">
          A showcase of recent full stack applications, interactive tools, and production-ready systems.
        </p>

        <div className="projects-section__grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card"
              style={{ '--project-gradient': project.gradient, '--project-color': project.iconColor }}
            >
              <div className="project-card__header-banner">
                <div className="project-card__banner-glow" />
                <div className="project-card__banner-pattern" />
                <div className="project-card__category-badge">
                  {project.category}
                </div>
                <div className="project-card__mockup-icon">
                  <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#ffffff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.live}
                    className="btn btn--small btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live Demo</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                  <a
                    href={project.github}
                    className="btn btn--small btn--outline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
