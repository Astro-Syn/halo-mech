import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CityScroll from './components/CityScroll.jsx'
import Sponsors from './components/Sponsors.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    // reducedMotion="user" turns animations off for people who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <CityScroll />
        <Sponsors />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </MotionConfig>
  )
}
