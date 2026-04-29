export default function FounderLab() {
  return (
    <section className="founder" id="instructor">
      <div className="container">
        <div className="founder-grid">
          <div className="founder-image-wrapper">
            <img src="/images/instructor.png" alt="CK Technologies Instructor" className="founder-image" style={{ objectFit: 'cover' }} />
            <div className="founder-glow" />
          </div>
          <div className="founder-content">
            <span className="section-tag">The Founder's Lab</span>
            <h2>Meet Your Instructor</h2>
            <p>
              A Machine Learning Engineer with deep industry experience building production-grade
              AI systems. At CK Technologies, every lesson is drawn from real engineering
              challenges — not textbook theory.
            </p>
            <p>
              You'll learn the same tools, patterns, and thinking frameworks used at top tech
              companies and research labs.
            </p>
            <div className="founder-highlights">
              <div className="founder-highlight">
                <div className="founder-highlight-icon">🔬</div>
                <div className="founder-highlight-text">
                  <h4>ML Engineer & Researcher</h4>
                  <p>Building production AI systems at scale</p>
                </div>
              </div>
              <div className="founder-highlight">
                <div className="founder-highlight-icon">🎓</div>
                <div className="founder-highlight-text">
                  <h4>500+ Students Trained</h4>
                  <p>Across Data Science, ML, and Fullstack tracks</p>
                </div>
              </div>
              <div className="founder-highlight">
                <div className="founder-highlight-icon">🏢</div>
                <div className="founder-highlight-text">
                  <h4>Industry-First Approach</h4>
                  <p>Curriculum shaped by real engineering workflows</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
