export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="navbar-logo">CK<span>Tech</span></a>
            <p>Industrial-grade training in Machine Learning, Data Science &amp; Fullstack Development. Built by engineers, for engineers.</p>
          </div>
          <div className="footer-col">
            <h4>Programs</h4>
            <a href="#courses">Machine Learning</a>
            <a href="#courses">Data Science</a>
            <a href="#courses">Fullstack Dev</a>
            <a href="#courses">Deep Learning</a>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <a href="#">Blog</a>
            <a href="#">GitHub</a>
            <a href="#">Community</a>
            <a href="#">FAQ</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter / X</a>
            <a href="#">WhatsApp</a>
            <a href="#">Email Us</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CK Technologies. All rights reserved.</p>
          <p className="footer-credit">Designed by <a href="https://perfectsite.in" target="_blank" rel="noopener noreferrer" style={{ color: '#22c55e', fontWeight: 'bold' }}>perfectsite.in</a></p>
        </div>
      </div>
    </footer>
  )
}
