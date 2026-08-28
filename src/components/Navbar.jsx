import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <button
          className="navbar__logo"
          onClick={() => scrollToSection('hero')}
        >
          C.JANI MANOJ
        </button>

        <button
          className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><button className="nav-link--about" onClick={() => scrollToSection('about')}>About</button></li>
          <li><button className="nav-link--skills" onClick={() => scrollToSection('skills')}>Skills</button></li>
          <li><button className="nav-link--certifications" onClick={() => scrollToSection('certifications')}>Certifications</button></li>
          <li><button className="nav-link--internships" onClick={() => scrollToSection('internships')}>Internships</button></li>
          <li><button className="nav-link--projects" onClick={() => scrollToSection('projects')}>Projects</button></li>
          <li><button className="nav-link--contact" onClick={() => scrollToSection('contact')}>Contact</button></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar

