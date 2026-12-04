import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import Img from './Img.jsx'

const TITLE = 'Cybernetic\nIntegration'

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
          {/* data-text feeds the two colour-split glitch layers drawn by ::before / ::after */}
          <h1 className="hero__title glitch" data-text={TITLE}>
            Cybernetic<br />Integration
          </h1>
          <p className="glitch-soft glitch-soft--1">
            Every generation brings new opportunities to improve efficiency, enhance
            performance, and redefine the relationship between humans and machines.
          </p>
          <div className="glitch-soft glitch-soft--2">
            <a href="#contact" className="btn hero__cta">
              Book an Appointment
            </a>
          </div>
        </motion.div>

        <motion.div className="hero__art" style={{ y: mechY }}>
          <div className="glitch-img">
            <div className="hero__orb" />
            <div className="float">
              <Img src="/images/hero-mech.png" alt="Winged cybernetic mech" label="hero-mech.png" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
