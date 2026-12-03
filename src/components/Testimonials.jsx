import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import Img from './Img.jsx'
import { EASE, Reveal, RevealGroup, RevealItem } from './Reveal.jsx'

const testimonials = [
  {
    name: 'Marcus Sinki',
    role: 'Operations Manager - TITAN INDUSTRIAL',
    avatar: 'marcus',
    quote: 'Reliability is everything in our industry, and Halo Mech understands that better than anyone.',
  },
  {
    name: 'Dr. Eva Cross',
    role: 'Director of Research - Syntech Labs',
    avatar: 'eva',
    quote: 'Halo Mech brought an entirely new level of innovation to our research facility. Their synthetic intelligence systems have streamlined our experiments.',
  },
  {
    name: 'Alexander Voss',
    role: 'CEO - Nexus Dynamics',
    avatar: 'alexander',
    quote: 'The engineering team at Halo Mech completely transformed our robotics division. Their custom mech architecture and AI integration exceeded every expectation.',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const flyY = useTransform(scrollYProgress, [0, 1], [80, -80])
  const flyRotate = useTransform(scrollYProgress, [0, 1], [-6, 6])

  return (
    <section id="testimonials" className="testimonials" ref={ref}>
      <div className="container">
        <Reveal as="h2" className="section-title">Testimonials</Reveal>

        <motion.div
          className="testimonials__art"
          style={{ y: flyY, rotate: flyRotate }}
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(14px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <div className="testimonials__glow" />
          <div className="float float--slow">
            <Img src="/images/dragonfly.png" alt="Cybernetic dragonfly" label="dragonfly.png" />
          </div>
        </motion.div>

        <RevealGroup className="testimonials__grid">
          {testimonials.map((t) => (
            <RevealItem as="figure" key={t.name} className="quote">
              <div className="quote__head">
                <Img
                  className="quote__avatar"
                  src={`/images/avatars/${t.avatar}.png`}
                  alt={t.name}
                  label={t.name[0]}
                />
                <div>
                  <div className="quote__name">{t.name}</div>
                  <div className="quote__role">{t.role}</div>
                </div>
              </div>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="quote__bracket" aria-hidden="true" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
