export default function Hero({ onViewSyllabus }) {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    size: `${2 + Math.random() * 3}px`,
  }))

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000')" }} />
      <div className="hero-grid-bg" />
      <div className="hero-particles">
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Now Enrolling — 2026 Cohort
          </div>
          <h1>
            Master the <span className="highlight">Architecture</span> of Intelligence.
          </h1>
          <p className="hero-subtitle">
            Industrial-grade training in ML &amp; Fullstack by engineers who build it.
            Go from zero to production-ready with real-world projects.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onViewSyllabus}>
              🚀 View Syllabus
            </button>
            <a href="#courses" className="btn-secondary">
              Browse Courses →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
