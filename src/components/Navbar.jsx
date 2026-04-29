import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="top-banner">
        <span>🚀 <strong>Limited Time:</strong> Enroll in any 2026 Cohort and secure your early-bird spot.</span>
        <a href="#contact">Claim Offer →</a>
      </div>
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">CK<span>Tech</span></a>
        <div className={`navbar-links${mobileOpen ? ' active' : ''}`}>
          <a href="#courses" onClick={() => setMobileOpen(false)}>Courses</a>
          <a href="#instructor" onClick={() => setMobileOpen(false)}>Instructor</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
          <a href="#courses" className="navbar-cta" onClick={() => setMobileOpen(false)}>Explore Courses</a>
        </div>
        <div 
          className={`mobile-toggle${mobileOpen ? ' active' : ''}`} 
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>
  )
}
