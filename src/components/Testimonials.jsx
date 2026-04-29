export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Software Engineer at Google",
      image: "/images/avatar1.png",
      quote: "The Machine Learning track is intense but incredibly rewarding. I went from knowing zero PyTorch to deploying a custom computer vision model to production within 16 weeks.",
    },
    {
      name: "David Chen",
      role: "Data Scientist at Meta",
      image: "/images/avatar2.png",
      quote: "What sets CK Tech apart is the focus on engineering best practices. We didn't just learn algorithms; we learned how to scale them and build proper CI/CD pipelines for ML models.",
    },
    {
      name: "Aisha Patel",
      role: "Fullstack Developer at Stripe",
      image: "/images/avatar3.png",
      quote: "The Fullstack course is brutally practical. The curriculum moves fast, but the mentorship was there 24/7. It's the closest thing to real industry experience I've seen in an educational program.",
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Alumni Success</span>
          <h2>Where Our Graduates Go</h2>
          <p>Join hundreds of alumni who have transformed their careers and are now engineering the future at top tech companies.</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-quote">"{t.quote}"</div>
              <div className="testimonial-author">
                <img src={t.image} alt={t.name} className="testimonial-avatar" style={{ objectFit: 'cover' }} />
                <div className="testimonial-info">
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
