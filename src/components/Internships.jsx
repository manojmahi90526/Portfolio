import vaultPdf from '../assets/cert-vaultsphere.pdf'
import awsPdf from '../assets/intern-aws.pdf'
import chakaliPdf from '../assets/intern-chakali.pdf'
import whatsappImg from '../assets/intern-whatsapp.jpeg'

const internships = [
  {
    title: 'Vault Sphere Internship',
    issuer: 'Vault Sphere Technologies',
    date: '2025',
    description: 'Hands-on internship experience in cloud infrastructure and virtualization technologies.',
    credential: vaultPdf,
    color: '#10b981',
  },
  {
    title: 'AWS Data Engineering',
    issuer: 'AWS Certification',
    date: '2025',
    description: 'AWS Data Engineering certification.',
    credential: awsPdf,
    color: '#ff9900',
  },
  {
    title: 'CHAKALI JANI MANOJ (405738)',
    issuer: 'Certificate',
    date: '2025',
    description: 'Professional certification credential.',
    credential: chakaliPdf,
    color: '#6c63ff',
  },
  {
    title: 'Certificate',
    issuer: 'Certificate',
    date: '2025',
    description: 'Additional certification.',
    credential: whatsappImg,
    color: '#ec4899',
  },
]

const InternshipIcon = ({ color }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
)

const Internships = () => {
  return (
    <section id="internships" className="internships-section">
      <h2 className="section-title">Internships</h2>
      <div className="internships__container">
        {internships.map((item, index) => (
          <div key={index} className="internship-card">
            <div className="internship-card__info">
              <div className="internship-card__icon" style={{ background: `${item.color}15` }}>
                <InternshipIcon color={item.color} />
              </div>
              <h3 className="internship-card__title">{item.title}</h3>
              <p className="internship-card__issuer">{item.issuer}</p>
              <p className="internship-card__date">{item.date}</p>
              <p className="internship-card__desc">{item.description}</p>
              <a
                href={item.credential}
                target="_blank"
                rel="noopener noreferrer"
                className="internship-card__link"
                style={{ color: item.color }}
              >
                View Certificate &rarr;
              </a>
            </div>
            <a
              href={item.credential}
              target="_blank"
              rel="noopener noreferrer"
              className="internship-card__preview-link"
              style={{ borderColor: `${item.color}40` }}
              title="Click to open certificate"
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
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Internships

