import { motion } from 'motion/react'
import { Reveal } from './Reveal.jsx'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <Reveal className="footer__tagline">
          <strong>ENGINEERING TOMORROW. TODAY.</strong>
          <p>
            Pushing the boundaries of mechanical engineering, artificial intelligence, and
            next-generation robotics. Building intelligent systems for a world without limitations.
          </p>
        </Reveal>

        <Reveal className="footer__cols" delay={0.1}>
          <div className="footer__col">
            <h4>EXPLORE</h4>
            <a href="#">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#">Technology</a>
            <a href="#">Research &amp; Development</a>
          </div>
          <div className="footer__col">
            <h4>RESOURCES</h4>
            <a href="#">Documentation</a>
            <a href="#">Technical Support</a>
            <a href="#">Careers</a>
            <a href="#contact">Contact</a>
          </div>
        </Reveal>

        <svg className="footer__divider" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d="M0 24 L24 1 L976 1 L1000 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>

        <Reveal className="footer__hq" delay={0.2}>
          <h4>CORPORATE HEADQUARTERS</h4>
          <p>Neo-Tokyo Industrial District</p>
          <p>Sector 07 · Innovation Tower · Level 42</p>
          <a href="mailto:contact@cybercore.tech">contact@cybercore.tech</a>
          <p className="footer__copy">Copyright © - Halo Mech INC, All Rights Reserved</p>
        </Reveal>
      </div>
      <div className="hazard" aria-hidden="true" />
    </footer>
  )
}
