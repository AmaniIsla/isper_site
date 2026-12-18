import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <a className="brand" href="#" aria-label="ISPER home">
        <span className="brand-mark">I</span>
        <span>ISPER</span>
      </a>
      <button className="menu-button" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span></span><span></span>
      </button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#approach" onClick={() => setMenuOpen(false)}>Our Approach</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <a className="nav-cta" href="#contact">Book a consultation</a>
    </header>
  )
}
