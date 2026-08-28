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
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: '2025',
    description: 'Industry 4.0 and IIoT certification.',
    credential: certPdf,
    color: '#6c63ff',
  },
  {
    title: '24 Hours Live Hackathon',
    issuer: 'Hackathon',
    date: '2025',
    description: '24-hour live hackathon participation.',
    credential: certHackathonPdf,
    color: '#f59e0b',
  },
  {
    title: 'CSS Certification',
    issuer: 'HackerRank',
    date: '2025',
    description: 'CSS3 proficiency certification.',
    credential: certCssPdf,
    color: '#1572b6',
  },
  {
    title: 'Certificate Deep Dive',
    issuer: 'Deep Dive Certification',
    date: '2025',
    description: 'Deep dive certification program.',
    credential: certDeepDivePdf,
    color: '#10b981',
  },
  {
    title: 'Article',
    issuer: 'Article Certification',
    date: '2025',
    description: 'Article certification.',
    credential: certArticlePdf,
    color: '#8b5cf6',
  },
  {
    title: 'Problem Solving',
    issuer: 'Problem Solving Certification',
    date: '2025',
    description: 'Problem solving certification.',
    credential: certProblemSolvingPdf,
    color: '#ef4444',
  },
  {
    title: 'Upper Intermediate',
    issuer: 'Upper Intermediate Certification',
    date: '2025',
    description: 'Upper intermediate level certification.',
    credential: certUpperIntermediatePdf,
    color: '#06b6d4',
  },
]

const CertificateIcon = ({ color }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
)

const ArrowIcon = ({ direction, onClick }) => (
  <button
    className={`cert-arrow cert-arrow--${direction}`}
    onClick={onClick}
    aria-label={`Scroll ${direction}`}
  >
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  const scroll = (direction) => {
    const el = scrollRef.current
    if (!el) return
    const cardWidth = el.querySelector('.cert-card')?.offsetWidth || 320
    const gap = 10
    const scrollAmount = (cardWidth + gap) * 3
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
    setTimeout(updateScrollState, 350)
  }

  return (
    <section id="certifications" className="certifications-section">
      <h2 className="section-title">Certifications</h2>
      <div className="certifications-carousel">
        {canScrollLeft && <ArrowIcon direction="left" onClick={() => scroll('left')} />}
        <div
          className="certifications-section__grid"
          ref={scrollRef}
          onScroll={updateScrollState}
        >
          {certificates.map((cert, index) => (
            <div key={index} className="cert-card">
              <div className="cert-card__icon" style={{ background: `${cert.color}15` }}>
                <CertificateIcon color={cert.color} />
              </div>
              <div className="cert-card__body">
                <div className="cert-card__header">
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <span className="cert-card__date">{cert.date}</span>
                </div>
                <p className="cert-card__issuer">{cert.issuer}</p>
                <p className="cert-card__desc">{cert.description}</p>
                <a href={cert.credential} target="_blank" rel="noopener noreferrer" className="cert-card__link" style={{ color: cert.color }}>
                  View Credential &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
        {canScrollRight && <ArrowIcon direction="right" onClick={() => scroll('right')} />}
      </div>
    </section>
  )
}

export default Certificates

