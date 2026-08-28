const skillsData = [
  { name: 'React', level: 90, color: '#61dafb' },
  { name: 'JavaScript', level: 88, color: '#f7df1e' },
  { name: 'TypeScript', level: 80, color: '#3178c6' },
  { name: 'Node.js', level: 82, color: '#339933' },
  { name: 'HTML/CSS', level: 92, color: '#e34f26' },
  { name: 'Python', level: 75, color: '#3776ab' },
  { name: 'Git', level: 85, color: '#f05032' },
  { name: 'MongoDB', level: 72, color: '#47a248' },
  { name: 'SQL', level: 78, color: '#336791' },
  { name: 'Docker', level: 65, color: '#2496ed' },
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
          <rect x="2" y="2" width="20" height="20" rx="2" fill="#1a1a2e" />
          <path d="M15 18.5c.8.5 1.8.8 2.8.5 1-.3 1.7-1.1 1.7-2.1 0-1.1-1-1.7-2-2.2-1.1-.5-2.3-1-2.3-2.4 0-1.3 1-2.4 2.5-2.8 1.5-.4 3 .1 3.9 1l-1.4.9c-.5-.6-1.4-.9-2.2-.7-.8.2-1.3.8-1.3 1.5 0 1 .9 1.5 2 2 1.1.5 2.4 1.1 2.4 2.6 0 1.5-1.2 2.6-2.8 3.1-1.6.5-3.5-.1-4.5-1.2L15 18.5zM9 18.2c.5.6 1.2 1 2 1 .8 0 1.3-.2 1.3-.7 0-.4-.3-.6-.9-.9l-.5-.2c-1.4-.5-2.3-1.2-2.3-2.6 0-1.4 1.1-2.4 2.9-2.4 1.2 0 2.1.4 2.7 1l-1.1 1.1c-.4-.5-1-.7-1.7-.7-.8 0-1.2.3-1.2.7 0 .4.4.6.9.8l.5.2c1.5.5 2.3 1.2 2.3 2.6 0 1.5-1.2 2.5-3 2.5-1.7 0-2.8-.7-3.4-1.5L9 18.2z" fill={color} />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="2" fill="#3178c6" />
          <path d="M5 12h14M12 5v14" stroke="#fff" strokeWidth="1.5" />
          <path d="M7 8h10M7 16h6" stroke="#fff" strokeWidth="1.5" />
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
    case 'HTML/CSS':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M4 3l1.5 18.5L12 23l6.5-1.5L20 3H4z" fill="#e34f26" />
          <path d="M17.5 7.5h-11l.4 4.5h10.2l-.6 6.5L12 19.5l-4.5-1-.3-3.5h2.2l.15 1.8L12 16.5l2.45-.7.3-3.3H7.3L6.8 5.5h10.4l.3 2z" fill="#fff" />
        </svg>
      )
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <ellipse cx="12" cy="8" rx="8" ry="5" fill="#3776ab" />
          <ellipse cx="12" cy="16" rx="8" ry="5" fill="#ffd43b" />
          <rect x="4" y="7" width="16" height="2" fill="#3776ab" />
          <rect x="4" y="15" width="16" height="2" fill="#ffd43b" />
          <circle cx="9" cy="8" r="1.2" fill="#fff" opacity="0.6" />
          <circle cx="15" cy="16" r="1.2" fill="#fff" opacity="0.6" />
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
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2C10 8 6 12 6 16c0 3.3 2.7 6 6 6s6-2.7 6-6c0-4-4-8-6-14z" fill="#47a248" />
          <path d="M12 2v20" stroke="#fff" strokeWidth="1" opacity="0.3" />
          <circle cx="12" cy="16" r="2" fill="#fff" opacity="0.5" />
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
          <div key={skill.name} className="skill-card" style={{ '--anim-delay': `${index * 0.08}s` }}>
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

