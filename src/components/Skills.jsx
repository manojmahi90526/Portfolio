const skillsData = [
  { name: 'React', level: 90, color: '#61dafb' },
  { name: 'JavaScript', level: 88, color: '#f7df1e' },
  { name: 'TypeScript', level: 80, color: '#3178c6' },
  { name: 'Java', level: 85, color: '#ea2d2e' },
  { name: 'Python', level: 78, color: '#3776ab' },
  { name: 'C++', level: 75, color: '#00599c' },
  { name: 'Node.js', level: 82, color: '#339933' },
  { name: 'Spring Boot', level: 76, color: '#6db33f' },
  { name: 'Next.js', level: 80, color: '#a855f7' },
  { name: 'HTML/CSS', level: 92, color: '#e34f26' },
  { name: 'Tailwind CSS', level: 86, color: '#06b6d4' },
  { name: 'MongoDB', level: 74, color: '#47a248' },
  { name: 'PostgreSQL', level: 78, color: '#4169e1' },
  { name: 'SQL', level: 80, color: '#336791' },
  { name: 'Docker', level: 68, color: '#2496ed' },
  { name: 'AWS', level: 70, color: '#ff9900' },
  { name: 'Git', level: 85, color: '#f05032' },
  { name: 'Linux', level: 75, color: '#facc15' },
]

const SkillIcon = ({ name, color }) => {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="-10.5 -9.45 21 18.9" width="32" height="32" fill="none">
          <circle cx="0" cy="0" r="2" fill={color} />
          <g stroke={color} strokeWidth="1" fill="none">
            <ellipse rx="10" ry="4.5" />
            <ellipse rx="10" ry="4.5" transform="rotate(60)" />
            <ellipse rx="10" ry="4.5" transform="rotate(120)" />
          </g>
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill={color}>
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#1a1a2e" />
          <path d="M15 18.5c.8.5 1.8.8 2.8.5 1-.3 1.7-1.1 1.7-2.1 0-1.1-1-1.7-2-2.2-1.1-.5-2.3-1-2.3-2.4 0-1.3 1-2.4 2.5-2.8 1.5-.4 3 .1 3.9 1l-1.4.9c-.5-.6-1.4-.9-2.2-.7-.8.2-1.3.8-1.3 1.5 0 1 .9 1.5 2 2 1.1.5 2.4 1.1 2.4 2.6 0 1.5-1.2 2.6-2.8 3.1-1.6.5-3.5-.1-4.5-1.2L15 18.5zM9 18.2c.5.6 1.2 1 2 1 .8 0 1.3-.2 1.3-.7 0-.4-.3-.6-.9-.9l-.5-.2c-1.4-.5-2.3-1.2-2.3-2.6 0-1.4 1.1-2.4 2.9-2.4 1.2 0 2.1.4 2.7 1l-1.1 1.1c-.4-.5-1-.7-1.7-.7-.8 0-1.2.3-1.2.7 0 .4.4.6.9.8l.5.2c1.5.5 2.3 1.2 2.3 2.6 0 1.5-1.2 2.5-3 2.5-1.7 0-2.8-.7-3.4-1.5L9 18.2z" fill={color} />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178c6" />
          <path d="M5 8h6M8 8v9M13.5 17c2.5 0 4-1 4-2.5S16 13 13.5 12.5 11 12 11 10s1.5-2 3.5-2c1.5 0 2.5.5 3 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M8.5 2.5c0 1.8 1.5 2.5 1.5 4s-1.5 2-1.5 3.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          <path d="M12.5 1.5c0 2 1.8 3 1.8 5s-1.8 2.5-1.8 4" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          <path d="M4 11.5h11c0 0 .5 4-2 6.5s-6 1.5-7 0c-.8-1.2-.5-6.5-.5-6.5z" fill={color} opacity="0.9" />
          <path d="M15 12.5c2 0 3.5 1 3.5 2.5s-1.5 2.5-3.5 2.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3 21.5c4 1.5 12 1.5 16 0" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M11.9 2c-3.1 0-5 .7-5 2.5v2h5v1.2H4.8C3 7.7 2 9.5 2 12.2s1 4.5 2.8 4.5h1.7v-2.3c0-2 1.8-3.7 3.8-3.7h5c1.8 0 3.2-1.4 3.2-3.2V5c0-1.8-2-3-6.6-3zm-1.8 1.7c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z" fill="#3776ab" />
          <path d="M12.1 22c3.1 0 5-.7 5-2.5v-2h-5v-1.2h7.1c1.8 0 2.8-1.8 2.8-4.5s-1-4.5-2.8-4.5h-1.7v2.3c0 2-1.8 3.7-3.8 3.7h-5c-1.8 0-3.2 1.4-3.2 3.2V19c0 1.8 2 3 6.6 3zm1.8-1.7c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" fill="#ffd43b" />
        </svg>
      )
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2.5L3.5 7.4v9.2L12 21.5l8.5-4.9V7.4L12 2.5z" fill="#00599c" opacity="0.85" />
          <path d="M10 9.2c-.6-.7-1.4-1.2-2.5-1.2-2 0-3.5 1.8-3.5 4s1.5 4 3.5 4c1.1 0 1.9-.5 2.5-1.2" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12.5 12h3M14 10.5v3M17.5 12h3M19 10.5v3" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill={color}>
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" opacity="0.8" />
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" fill="none" stroke={color} strokeWidth="0.5" />
          <path d="M12 22V12" stroke="#fff" strokeWidth="1" opacity="0.3" />
          <path d="M7 9.5l5-2.5 5 2.5" stroke="#fff" strokeWidth="1" fill="none" opacity="0.4" />
        </svg>
      )
    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <circle cx="12" cy="12" r="10" fill="#6db33f" opacity="0.15" />
          <path d="M20.5 4.5C13.5 4 6.5 8.5 4.5 14.5c-1 3 .5 6 2.5 6.5 2 .5 5-1 8-4.5 4-4.5 5.5-10 5.5-12z" fill={color} />
          <path d="M4.5 21C8 17 14 11.5 19.5 5.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10.5 15.5c2.5-1 4.5-3 6-5.5" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <circle cx="12" cy="12" r="10" fill="#111827" stroke={color} strokeWidth="1.2" />
          <path d="M7.5 7.5v9M16.5 7.5v9" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 8l9 9" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'HTML/CSS':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M4 3l1.5 18.5L12 23l6.5-1.5L20 3H4z" fill="#e34f26" />
          <path d="M17.5 7.5h-11l.4 4.5h10.2l-.6 6.5L12 19.5l-4.5-1-.3-3.5h2.2l.15 1.8L12 16.5l2.45-.7.3-3.3H7.3L6.8 5.5h10.4l.3 2z" fill="#fff" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M6 9.5c1.3-1.8 2.8-2.3 4.5-1.4 1 .5 1.8 1.4 2.6 2.3 1.3 1.4 2.8 2.3 4.6 2.3 1.8 0 3.3-.9 4.3-2.7-1.3 1.8-2.8 2.3-4.5 1.4-1-.5-1.8-1.4-2.6-2.3-1.3-1.4-2.8-2.3-4.6-2.3-1.8 0-3.3.9-4.3 2.7z" fill={color} />
          <path d="M2 15.5c1.3-1.8 2.8-2.3 4.5-1.4 1 .5 1.8 1.4 2.6 2.3 1.3 1.4 2.8 2.3 4.6 2.3 1.8 0 3.3-.9 4.3-2.7-1.3 1.8-2.8 2.3-4.5 1.4-1-.5-1.8-1.4-2.6-2.3-1.3-1.4-2.8-2.3-4.6-2.3-1.8 0-3.3.9-4.3 2.7z" fill={color} opacity="0.85" />
        </svg>
      )
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2C10 8 6 12 6 16c0 3.3 2.7 6 6 6s6-2.7 6-6c0-4-4-8-6-14z" fill="#47a248" />
          <path d="M12 2v20" stroke="#fff" strokeWidth="1" opacity="0.3" />
          <circle cx="12" cy="16" r="2" fill="#fff" opacity="0.5" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#336791" opacity="0.15" />
          <path d="M12 4c-4.2 0-7.5 2.8-7.5 7 0 2.8 1.4 5.2 3.8 6.4V20l2.8-1.4v-2c.6.2 1.3.3 2 .3s1.4-.1 2-.3v2l2.8 1.4v-2.6c2.4-1.2 3.8-3.6 3.8-6.4 0-4.2-3.3-7-7.7-7z" fill={color} />
          <circle cx="9" cy="10" r="1" fill="#fff" />
          <circle cx="15" cy="10" r="1" fill="#fff" />
          <path d="M9.5 13.8c1.5 1 3.5 1 5 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="2" fill="#336791" />
          <path d="M3 8h18" stroke="#fff" strokeWidth="1.5" opacity="0.4" />
          <circle cx="7.5" cy="12" r="1" fill="#fff" opacity="0.7" />
          <circle cx="7.5" cy="15.5" r="1" fill="#fff" opacity="0.7" />
          <path d="M11 12h5M11 15.5h5" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        </svg>
      )
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="2" y="8" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="6" y="8" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="10" y="8" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="6" y="4" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="10" y="4" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="14" y="8" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="14" y="12" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="10" y="12" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="6" y="12" width="3" height="3" rx="0.5" fill="#2496ed" />
          <rect x="2" y="12" width="3" height="3" rx="0.5" fill="#2496ed" />
          <path d="M2 15h18c0 3-3 5-9 5S2 19 2 15z" fill="#2496ed" opacity="0.3" />
        </svg>
      )
    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M6 16c4 2.5 8 2.5 12 0" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M16 15l2.5 1-1 2.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 11.5a3.5 3.5 0 0 1 6.8-1A2.8 2.8 0 0 1 17 13a2.5 2.5 0 0 1-2.5 2.5H7a3 3 0 0 1 0-6" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        </svg>
      )
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2L2 12l10 10 10-10L12 2z" fill="#f05032" />
          <circle cx="12" cy="12" r="3" fill="#fff" />
          <path d="M8 8l8 8M16 8l-8 8" stroke="#f05032" strokeWidth="1.5" />
        </svg>
      )
    case 'Linux':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <ellipse cx="12" cy="7" rx="4" ry="4.5" fill={color} />
          <circle cx="10.5" cy="6" r="0.8" fill="#1e1e36" />
          <circle cx="13.5" cy="6" r="0.8" fill="#1e1e36" />
          <polygon points="12,7 10.5,9 13.5,9" fill="#ea580c" />
          <path d="M6.5 13c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5c0 3.5-1.5 6.5-5.5 6.5s-5.5-3-5.5-6.5z" fill="#1f2937" />
          <ellipse cx="12" cy="14" rx="3.2" ry="4" fill="#f8fafc" />
          <ellipse cx="8.5" cy="20.5" rx="3" ry="1.2" fill="#ea580c" />
          <ellipse cx="15.5" cy="20.5" rx="3" ry="1.2" fill="#ea580c" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill={color}>
          <circle cx="12" cy="12" r="10" opacity="0.8" />
          <path d="M12 8v8M8 12h8" stroke="#fff" strokeWidth="2" />
        </svg>
      )
  }
}

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Skills &amp; Technologies</h2>
      <div className="skills-section__grid">
        {skillsData.map((skill, index) => (
          <div key={skill.name} className="skill-card" style={{ '--anim-delay': `${index * 0.05}s` }}>
            <div className="skill-card__icon-wrap" style={{ background: `${skill.color}18` }}>
              <SkillIcon name={skill.name} color={skill.color} />
            </div>
            <div className="skill-card__body">
              <div className="skill-card__header">
                <span className="skill-card__name">{skill.name}</span>
                <span className="skill-card__level">{skill.level}%</span>
              </div>
              <div className="skill-card__bar">
                <div
                  className="skill-card__fill"
                  style={{ width: `${skill.level}%`, backgroundColor: skill.color }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

