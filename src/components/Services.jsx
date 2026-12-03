import { useEffect, useRef } from 'react'
import { Reveal, RevealGroup, RevealItem } from './Reveal.jsx'

const services = [
  {
    division: 'Division 1',
    title: 'Synthetic Intelligence & Automation',
    body: 'Redefine operational efficiency through intelligent automation and synthetic intelligence. By integrating adaptive algorithms with advanced robotic hardware, we create autonomous solutions capable of responding to changing environments and evolving operational demands.',
  },
  {
    division: 'Division 2',
    title: 'Advanced Robotics Manufacturing',
    body: 'Innovation begins on the production floor. Our advanced manufacturing division combines automated fabrication, precision component assembly, and next-generation material engineering to produce high-performance robotic systems.',
    featured: true,
  },
  {
    division: 'Division 3',
    title: 'Enhancements & Upgrades',
    body: 'Give your machines the intelligence to adapt, analyze, and respond. Our AI integration services incorporate advanced neural processing, autonomous decision-making, and intelligent environmental recognition into robotic platforms.',
  },
]

export default function Services() {
  const videoRef = useRef(null)

  // Only play the background loop while the section is on screen
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section id="services" className="services">
      <div className="services__bg" aria-hidden="true">
        <video
          ref={videoRef}
          className="services__video"
          src="/videos/grid-waves.mp4"
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="services__shade" />
      </div>
      <div className="container">
        <Reveal as="h2" className="section-title">Services</Reveal>
        <RevealGroup className="services__grid">
          {services.map((s) => (
            <RevealItem
              as="article"
              key={s.title}
              className={`card ${s.featured ? 'card--featured' : ''}`}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <span className="card__division">{s.division}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
