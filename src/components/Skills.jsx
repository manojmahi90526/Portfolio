const skillsData = [
  { name: 'React', level: 90, color: '#61dafb' },
  { name: 'JavaScript', level: 88, color: '#f7df1e' },
  { name: 'Java', level: 85, color: '#ea2d2e' },
  { name: 'Python', level: 78, color: '#3776ab' },
  { name: 'Node.js', level: 82, color: '#339933' },
  { name: 'Spring Boot', level: 76, color: '#6db33f' },
  { name: 'HTML/CSS', level: 92, color: '#e34f26' },
  { name: 'Tailwind CSS (Basics)', level: 70, color: '#06b6d4' },
  { name: 'MongoDB', level: 74, color: '#47a248' },
  { name: 'SQL', level: 80, color: '#336791' },
  { name: 'Git', level: 85, color: '#f05032' },
  { name: 'GitHub', level: 88, color: '#8b5cf6' },
  { name: 'VS Code', level: 90, color: '#007acc' },
  { name: 'Eclipse', level: 80, color: '#f59e0b' },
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
    case 'HTML/CSS':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M4 3l1.5 18.5L12 23l6.5-1.5L20 3H4z" fill="#e34f26" />
          <path d="M17.5 7.5h-11l.4 4.5h10.2l-.6 6.5L12 19.5l-4.5-1-.3-3.5h2.2l.15 1.8L12 16.5l2.45-.7.3-3.3H7.3L6.8 5.5h10.4l.3 2z" fill="#fff" />
        </svg>
      )
    case 'Tailwind CSS':
    case 'Tailwind CSS (Basics)':
    case 'Tailwind CSS(basics)':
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
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M12 2L2 12l10 10 10-10L12 2z" fill="#f05032" />
          <circle cx="12" cy="12" r="3" fill="#fff" />
          <path d="M8 8l8 8M16 8l-8 8" stroke="#f05032" strokeWidth="1.5" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            fill={color}
          />
        </svg>
      )
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path d="M17.5 2.5l4.5 2.2v14.6l-4.5 2.2-10.8-9.5L17.5 2.5z" fill={color} />
          <path d="M17.5 2.5L7.2 11.2l-4.7-3.6L17.5 2.5z" fill={color} opacity="0.75" />
          <path d="M17.5 21.5L7.2 12.8l-4.7 3.6L17.5 21.5z" fill={color} opacity="0.75" />
          <path d="M2.5 7.6v8.8l4.7-4.4-4.7-4.4z" fill={color} opacity="0.9" />
        </svg>
      )
    case 'Eclipse':
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <circle cx="12" cy="12" r="9" fill="#2c2255" />
          <circle cx="12" cy="12" r="8" fill={color} opacity="0.25" stroke={color} strokeWidth="1.5" />
          <circle cx="13.5" cy="10.5" r="6.5" fill="#1e1b4b" />
          <path d="M3 13.5h18M4.5 16h15M6.5 18.5h11" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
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
          <div
            key={skill.name}
            className="skill-card"
            style={{
              '--skill-color': skill.color,
              '--anim-delay': `${index * 0.04}s`
            }}
          >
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

