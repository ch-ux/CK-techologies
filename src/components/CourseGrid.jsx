const courses = [
  {
    icon: '🧠',
    title: 'Machine Learning',
    desc: 'From linear regression to deep neural networks. Build, train, and deploy production ML models.',
    duration: '16 weeks',
    level: 'Intermediate',
    popular: true,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=600'
  },
  {
    icon: '📊',
    title: 'Data Science',
    desc: 'Master data wrangling, visualization, and statistical analysis with Python and real datasets.',
    duration: '12 weeks',
    level: 'Beginner',
    popular: true,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
  },
  {
    icon: '🌐',
    title: 'Fullstack Development',
    desc: 'Build scalable web applications from frontend to backend using React, Node.js, and cloud services.',
    duration: '20 weeks',
    level: 'Beginner',
    popular: false,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600'
  },
  {
    icon: '🤖',
    title: 'Deep Learning & AI',
    desc: 'CNNs, RNNs, Transformers, and GANs. Build cutting-edge AI systems with PyTorch and TensorFlow.',
    duration: '14 weeks',
    level: 'Advanced',
    popular: false,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600'
  },
  {
    icon: '☁️',
    title: 'Cloud & MLOps',
    desc: 'Deploy ML pipelines on AWS and GCP. CI/CD, Docker, Kubernetes, and model monitoring at scale.',
    duration: '10 weeks',
    level: 'Intermediate',
    popular: false,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
  },
  {
    icon: '🐍',
    title: 'Python for Engineers',
    desc: 'Master Python fundamentals, OOP, and data structures. The foundation for every tech career.',
    duration: '8 weeks',
    level: 'Beginner',
    popular: false,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600'
  },
]

export default function CourseGrid({ onViewSyllabus }) {
  return (
    <section className="courses" id="courses">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Programs</span>
          <h2>Industry-Standard Curriculum</h2>
          <p>Every course is built around real engineering challenges, not toy examples.</p>
        </div>
        <div className="course-grid">
          {courses.map((c, i) => (
            <div className="course-card" key={i}>
              <div className="course-card-image" style={{ backgroundImage: `url(${c.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="course-card-overlay"></div>
                {c.popular && <span className="course-ribbon">Popular</span>}
                <span className="course-card-icon">{c.icon}</span>
              </div>
              <div className="course-card-body">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="course-meta">
                  <span>⏱ {c.duration}</span>
                  <span>📶 {c.level}</span>
                </div>
              </div>
              <div className="course-card-footer">
                <button className="btn-syllabus" onClick={() => onViewSyllabus(c.title)}>
                  View Syllabus →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
