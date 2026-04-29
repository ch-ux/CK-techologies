import { useState, useEffect, useRef } from 'react'

const stats = [
  { icon: '⚡', number: 80, suffix: '%', label: 'Hands-on Labs' },
  { icon: '🏗️', number: 50, suffix: '+', label: 'Real-world Projects' },
  { icon: '🎯', number: 100, suffix: '%', label: 'Industry Mentorship' },
]

function AnimatedNumber({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let current = 0
          const step = Math.ceil(target / 40)
          const timer = setInterval(() => {
            current += step
            if (current >= target) {
              current = target
              clearInterval(timer)
            }
            setCount(current)
          }, 30)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-number">
              <AnimatedNumber target={s.number} suffix={s.suffix} />
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
