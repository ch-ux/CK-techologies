import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const phoneNumber = "918498832526"; // User requested WhatsApp number
      const message = `Hi! My name is ${formData.name}. My email is ${formData.email}. I have a question:\n\n${formData.message}`;
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, '_blank');

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-tag">Get in Touch</span>
            <h2>Ready to Start Your Journey?</h2>
            <p>Whether you have a question about the curriculum, pricing, or if a program is right for you, our team is here to help.</p>
            
            <div className="contact-details">
              <div className="contact-detail-item">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>admissions@cktech.edu</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-icon">📞</span>
                <div>
                  <h4>Call / WhatsApp</h4>
                  <p>+91 84988 32526</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Office</h4>
                  <p>Remote / Global Cohorts</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon">✅</div>
                <h3>Message Sent!</h3>
                <p>We've received your inquiry and will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="How can we help you?" 
                    required 
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message 🚀
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
