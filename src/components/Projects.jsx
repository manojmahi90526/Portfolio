import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB featuring real-time inventory management.',
    image: reactLogo,
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    live: '#',
    github: '#',
  },
  {
    title: 'Task Management App',
    description: 'A collaborative task management tool with drag-and-drop boards, real-time updates, and team features.',
    image: viteLogo,
    tags: ['React', 'TypeScript', 'Socket.io', 'PostgreSQL'],
    live: '#',
    github: '#',
  },
  {
    title: 'AI Content Generator',
    description: 'An AI-powered content generation platform using OpenAI API with customizable templates and export options.',
    image: reactLogo,
    tags: ['Next.js', 'OpenAI', 'Tailwind', 'Prisma'],
    live: '#',
    github: '#',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-section__grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-card__image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-card__body">
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>
              <div className="project-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-card__tag">{tag}</span>
                ))}
              </div>
              <div className="project-card__actions">
                <a href={project.live} className="btn btn--small btn--primary" target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
                <a href={project.github} className="btn btn--small btn--outline" target="_blank" rel="noopener noreferrer">
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

