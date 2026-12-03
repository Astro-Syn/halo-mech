import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import Img from './Img.jsx'
import { EASE } from './Reveal.jsx'

const line = (delay) => ({
  initial: { opacity: 0, y: 30, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 1, ease: EASE, delay },
})

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mechY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ y: textY, opacity: fade }}>
          <motion.h1 {...line(0.3)}>
            Cybernetic<br />Integration
          </motion.h1>
          <motion.p {...line(0.45)}>
            Every generation brings new opportunities to improve efficiency, enhance
            performance, and redefine the relationship between humans and machines.
          </motion.p>
          <motion.a href="#contact" className="btn" {...line(0.6)}>
            Book an Appointment
          </motion.a>
        </motion.div>

        <motion.div
          className="hero__art"
          style={{ y: mechY }}
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
        >
          <div className="hero__glow" />
          <div className="float">
            <Img src="/images/hero-mech.png" alt="Winged cybernetic mech" label="hero-mech.png" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
