import { useEffect, useState } from 'react'
import './styles/Navbar.css'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <a href="#home" className="nav-logo hover-target" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="rgba(6, 182, 212, 0.1)" stroke="var(--accent)" strokeWidth="2"/>
            <path d="M8.5 22.5L13.5 9.5L17 18.5" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.2 18.5H15.5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
            <path d="M23.5 11.5C23.5 10.2 22.4 9.5 20.9 9.5C19.4 9.5 18.3 10.3 18.3 11.6C18.3 14.3 23.8 13.8 23.8 17.2C23.8 18.8 22.5 19.8 20.8 19.8C19.1 19.8 18 19 17.8 17.7" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round"/>
            <circle cx="23" cy="22.5" r="1.4" fill="#F8FAFC"/>
          </svg>
          <span>Akash</span>
        </a>

        <ul className="nav-links nav-links-desktop">
          {navLinks.map(link => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`nav-link hover-target ${activeSection === link.href.slice(1) ? 'nav-link-active' : ''}`}
              >
                <span className="nav-link-text">{link.name}</span>
                <span className="nav-link-hover">{link.name}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/href={`${import.meta.env.BASE_URL}AkashCV.pdf`}"
          className="nav-resume hover-target"
          download="akashCV.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </a>

        <button
          className="nav-hamburger hover-target"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu rendered OUTSIDE nav to avoid backdrop-filter containing block */}
      <div className={`mobile-menu-overlay ${menuOpen ? 'mobile-menu-open' : ''}`}>
        <ul className="mobile-menu-links">
          {navLinks.map(link => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`mobile-menu-link ${activeSection === link.href.slice(1) ? 'mobile-menu-link-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Navbar
