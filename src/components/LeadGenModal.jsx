import { useState } from 'react'

export default function LeadGenModal({ isOpen, onClose, courseName }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && name) {
      const phoneNumber = "918498832526"; // Updated to real number
      const message = `Hi! My name is ${name}. I am interested in the ${courseName || 'courses'} roadmap. My email is ${email}.`;
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, '_blank');

      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setEmail('')
        setName('')
        onClose()
      }, 2500)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        {submitted ? (
          <>
            <div className="modal-icon">✅</div>
            <h3>Redirecting...</h3>
            <p>We are opening a WhatsApp chat for you. Just hit send on the pre-filled message!</p>
          </>
        ) : (
          <>
            <div className="modal-icon">💬</div>
            <h3>Chat with Admissions</h3>
            <p>
              Enter your details below to instantly connect with an advisor on WhatsApp regarding <strong>{courseName || 'our courses'}</strong>.
            </p>
            <form className="modal-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Continue to WhatsApp →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
