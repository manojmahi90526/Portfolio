import { useState, useRef } from 'react'
import certPdf from '../assets/cert-industry4.0.pdf'
import certCssPdf from '../assets/cert-css.pdf'
import certHackathonPdf from '../assets/cert-hackathon.pdf'
import certDeepDivePdf from '../assets/cert-deepdive.pdf'
import certArticlePdf from '../assets/cert-article.pdf'
import certProblemSolvingPdf from '../assets/cert-problem-solving.pdf'
import certUpperIntermediatePdf from '../assets/cert-upper-intermediate.pdf'

const certificates = [
  {
    title: 'Introduction to Industry 4.0 and Industrial IoT',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: '2025',
    description: 'Advanced engineering certification in Industry 4.0, automation, and IIoT architectures.',
    credential: certPdf,
    color: '#6366f1',
    badge: 'IoT & Industry',
  },
  {
    title: '24 Hours Live Hackathon',
    issuer: 'Live Hackathon',
    date: '2025',
    description: 'Rapid product design, full stack development, and collaborative problem solving under 24 hours.',
    credential: certHackathonPdf,
    color: '#f59e0b',
    badge: 'Hackathon',
  },
  {
    title: 'CSS Certification',
    issuer: 'HackerRank',
    date: '2025',
    description: 'Demonstrated mastery in modern CSS3, responsive layout patterns, grid, and animations.',
    credential: certCssPdf,
    color: '#06b6d4',
    badge: 'Frontend',
  },
  {
    title: 'Certificate Deep Dive',
    issuer: 'Deep Dive Program',
    date: '2025',
    description: 'In-depth conceptual study and rigorous technical evaluation program.',
    credential: certDeepDivePdf,
    color: '#10b981',
    badge: 'Technical',
  },
  {
    title: 'Technical Article Publication',
    issuer: 'Article Publication',
    date: '2025',
    description: 'Authored and published technical research and architectural documentation.',
    credential: certArticlePdf,
    color: '#a855f7',
    badge: 'Publication',
  },
  {
    title: 'Problem Solving & Algorithms',
    issuer: 'Problem Solving Assessment',
    date: '2025',
    description: 'Algorithmic efficiency, data structures, and optimized problem solving competencies.',
    credential: certProblemSolvingPdf,
    color: '#ef4444',
    badge: 'Algorithms',
  },
  {
    title: 'Upper Intermediate Certification',
    issuer: 'Technical Assessment',
    date: '2025',
    description: 'Advanced level technical competency validation and assessment certification.',
    credential: certUpperIntermediatePdf,
    color: '#ec4899',
    badge: 'Assessment',
  },
]

const CertificateIcon = ({ color }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 15l-2 5l9-4l-4-9" opacity="0.3" fill={color} />
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
)

const ArrowIcon = ({ direction, onClick, disabled }) => (
  <button
    className={`cert-arrow cert-arrow--${direction} ${disabled ? 'cert-arrow--disabled' : ''}`}
    onClick={onClick}
    aria-label={`Scroll ${direction}`}
    disabled={disabled}
  >
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left' ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
    </svg>
  </button>
)

const Certificates = () => {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 15)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 15)
  }

  const scroll = (direction) => {
    const el = scrollRef.current
    if (!el) return
    const cardWidth = el.querySelector('.cert-card')?.offsetWidth || 340
    const gap = 20
    const scrollAmount = (cardWidth + gap) * 2
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
    setTimeout(updateScrollState, 350)
  }

  return (
    <section id="certifications" className="certifications-section">
      <h2 className="section-title">Certifications &amp; Credentials</h2>
      <p className="certifications-section__subtitle">
        Verified certificates and specialized achievements across engineering, hackathons, and algorithms.
      </p>

      <div className="certifications-carousel-wrapper">
        <ArrowIcon direction="left" onClick={() => scroll('left')} disabled={!canScrollLeft} />
        
        <div
          className="certifications-section__grid"
          ref={scrollRef}
          onScroll={updateScrollState}
        >
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="cert-card"
              style={{ '--cert-color': cert.color }}
            >
              <div className="cert-card__top">
                <div className="cert-card__icon" style={{ background: `${cert.color}15`, color: cert.color }}>
                  <CertificateIcon color={cert.color} />
                </div>
                <div className="cert-card__badges">
                  <span className="cert-card__tag" style={{ background: `${cert.color}15`, color: cert.color }}>
                    {cert.badge}
                  </span>
                  <span className="cert-card__date">{cert.date}</span>
                </div>
              </div>

              <div className="cert-card__body">
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
                <p className="cert-card__desc">{cert.description}</p>
              </div>

              <div className="cert-card__footer">
                <a
                  href={cert.credential}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-card__link"
                  style={{ color: cert.color }}
                >
                  <span>View Verified Credential</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <ArrowIcon direction="right" onClick={() => scroll('right')} disabled={!canScrollRight} />
      </div>
    </section>
  )
}

export default Certificates
