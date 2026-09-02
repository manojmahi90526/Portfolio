import vaultPdf from '../assets/cert-vaultsphere.pdf'
import awsPdf from '../assets/intern-aws.pdf'
import chakaliPdf from '../assets/intern-chakali.pdf'
import whatsappImg from '../assets/intern-whatsapp.jpeg'

const internships = [
  {
    title: 'Cloud Infrastructure & Virtualization',
    role: 'Virtualization & Cloud Intern',
    issuer: 'Vault Sphere Technologies',
    date: '2025',
    description: 'Hands-on internship experience designing virtual network architectures, managing cloud instances, and optimizing cloud infrastructure reliability.',
    credential: vaultPdf,
    color: '#10b981',
    tags: ['Cloud Infrastructure', 'Virtualization', 'Systems'],
  },
  {
    title: 'AWS Data Engineering & Cloud Data',
    role: 'Data Engineering Trainee',
    issuer: 'AWS Certification Program',
    date: '2025',
    description: 'Specialized data pipeline development, big data storage architectures, and AWS analytics services implementation.',
    credential: awsPdf,
    color: '#f59e0b',
    tags: ['AWS', 'Data Engineering', 'Pipelines'],
  },
  {
    title: 'Technical Traineeship & Development',
    role: 'Software Development Intern',
    issuer: 'CHAKALI JANI MANOJ (Credential #405738)',
    date: '2025',
    description: 'Full stack development internship involving modern web application architecture, agile delivery, and modular coding standards.',
    credential: chakaliPdf,
    color: '#6366f1',
    tags: ['Full Stack', 'Software Dev', 'Architecture'],
  },
  {
    title: 'Applied Engineering & Solutions',
    role: 'Technical Contributor',
    issuer: 'Engineering Credential',
    date: '2025',
    description: 'Professional practical training, project implementation, and technical problem resolution.',
    credential: whatsappImg,
    color: '#ec4899',
    tags: ['Engineering', 'Hands-on', 'Solutions'],
  },
]

const InternshipIcon = ({ color }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
)

const Internships = () => {
  return (
    <section id="internships" className="internships-section">
      <h2 className="section-title">Experience &amp; Internships</h2>
      <p className="internships-section__subtitle">
        Real-world experience in cloud systems, data engineering, and agile full-stack development.
      </p>

      <div className="internships__container">
        {internships.map((item, index) => (
          <div
            key={index}
            className="internship-card"
            style={{ '--intern-color': item.color }}
          >
            <div className="internship-card__info">
              <div className="internship-card__top">
                <div className="internship-card__icon" style={{ background: `${item.color}15` }}>
                  <InternshipIcon color={item.color} />
                </div>
                <div>
                  <span className="internship-card__issuer">{item.issuer}</span>
                  <h3 className="internship-card__title">{item.title}</h3>
                </div>
              </div>

              <div className="internship-card__meta">
                <span className="internship-card__role">{item.role}</span>
                <span className="internship-card__date">{item.date}</span>
              </div>

              <p className="internship-card__desc">{item.description}</p>

              <div className="internship-card__tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="internship-card__tag">
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={item.credential}
                target="_blank"
                rel="noopener noreferrer"
                className="internship-card__link"
                style={{ color: item.color }}
              >
                <span>View Full Certificate</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>

            <a
              href={item.credential}
              target="_blank"
              rel="noopener noreferrer"
              className="internship-card__preview-link"
              title="Click to preview certificate"
            >
              <div className="internship-card__preview">
                {item.credential.endsWith('.pdf') ? (
                  <embed
                    src={item.credential}
                    type="application/pdf"
                    className="internship-card__pdf"
                    title={item.title}
                  />
                ) : (
                  <img
                    src={item.credential}
                    alt={item.title}
                    className="internship-card__pdf"
                  />
                )}
                <div className="internship-card__preview-overlay">
                  <div className="internship-card__preview-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    <span>Expand</span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Internships
