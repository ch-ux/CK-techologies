import { useState } from 'react'

export default function FAQ() {
  const faqs = [
    {
      question: "Do I need prior programming experience?",
      answer: "For our Beginner tracks (Python, Data Science), no prior experience is required. For Intermediate/Advanced tracks (Machine Learning, Deep Learning, Fullstack), we expect you to be comfortable with basic programming concepts (variables, loops, functions)."
    },
    {
      question: "Is this a self-paced course or a cohort?",
      answer: "We run live, instructor-led cohorts. While we provide extensive recorded material, the core value comes from live coding sessions, code reviews, and direct mentorship from industry engineers."
    },
    {
      question: "Do you help with job placement?",
      answer: "Yes. In the final 4 weeks of the program, we focus heavily on portfolio building, technical interview prep (LeetCode/System Design), and resume optimization. We also refer top graduates directly to our hiring partners."
    },
    {
      question: "What is the time commitment required?",
      answer: "Expect to spend 15-20 hours per week. This includes 4 hours of live sessions, plus 10-15 hours of independent work on labs and projects. These are rigorous, industrial-grade programs designed to make you production-ready."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Common Questions</span>
          <h2>Everything You Need to Know</h2>
          <p>Get answers to the most frequently asked questions about our curriculum and enrollment process.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
