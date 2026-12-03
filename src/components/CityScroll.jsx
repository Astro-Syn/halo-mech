import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const VIDEO_SRC = '/videos/cityscape.mp4'


const captions = [
  { from: 0.02, to: 0.24, text: 'Located in the heart of the Industrial District.', size: 'xl' },
  { from: 0.24, to: 0.44,  text: 'The city never sleeps. Neither do our machines.', align: 'left' },
  { from: 0.44, to: 0.64, text: 'Where chrome meets consciousness, and steel learns to think.', align: 'right' },
  { from: 0.64, to: 0.82,  text: "Where there's a purpose for everything.", align: 'left' },
  { from: 0.82, to: 1,  text: "The future isn't coming. It's already online.", size: 'xl' },
]

function Caption({ progress, from, to, kicker, text, size, align = 'center' }) {
  const fade = Math.min(0.05, (to - from) / 4)

  const stays = to >= 1
  const range = stays ? [from, from + fade] : [from, from + fade, to - fade, to]
  const opacity = useTransform(progress, range, stays ? [0, 1] : [0, 1, 1, 0])
  const y = useTransform(progress, range, stays ? [40, 0] : [40, 0, 0, -40])
  const blur = useTransform(
    progress,
    range,
    stays ? ['blur(10px)', 'blur(0px)'] : ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(10px)'],
  )

  const spacing = useTransform(progress, [from, from + fade * 2], ['0.12em', '0em'])

  return (
    <motion.div className={`city__caption city__caption--${align} ${size === 'xl' ? 'city__caption--xl' : ''}`} style={{ opacity, y, filter: blur }}>
      <span className="city__kicker">{kicker}</span>
      <motion.p style={{ letterSpacing: spacing }}>{text}</motion.p>
    </motion.div>
  )
}

export default function CityScroll() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const target = useRef(0)
  const [src, setSrc] = useState(null)
  const [pct, setPct] = useState(0)


  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  const { scrollYProgress: enter } = useScroll({ target: sectionRef, offset: ['start end', 'start start'] })

  const inset = useTransform(enter, [0, 1], [12, 0])
  const radius = useTransform(enter, [0, 1], [28, 0])
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% 0% ${i}% round ${r}px)`)
  const scale = useTransform(enter, [0, 1], [1.25, 1])
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1])


  useEffect(() => {
    let url
    let cancelled = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        fetch(VIDEO_SRC)
          .then((r) => r.blob())
          .then((blob) => {
            if (cancelled) return
            url = URL.createObjectURL(blob)
            setSrc(url)
          })
          .catch(() => !cancelled && setSrc(VIDEO_SRC))
      },
      { rootMargin: '1500px 0px' },
    )
    io.observe(sectionRef.current)
    return () => {
      cancelled = true
      io.disconnect()
      if (url) URL.revokeObjectURL(url)
    }
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    target.current = p
    setPct(Math.round(p * 100))
  })


  useEffect(() => {
    let raf
    let current = 0
    const tick = () => {
      const v = videoRef.current
      if (v && v.duration && !v.seeking) {
        const goal = target.current * (v.duration - 0.05)
        current += (goal - current) * 0.12
        if (Math.abs(goal - current) < 0.001) current = goal
        if (Math.abs(v.currentTime - current) > 0.01) v.currentTime = current
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="city" ref={sectionRef} aria-label="Halo Mech headquarters">
      <div className="city__sticky">
        <motion.div className="city__frame" style={{ clipPath }}>
          <motion.video
            ref={videoRef}
            className="city__video"
            src={src ?? undefined}
            muted
            playsInline
            preload="auto"
            style={{ scale }}
            aria-hidden="true"
          />
          <div className="city__tint" />
          <div className="city__vignette" />
          <div className="city__grid" />

          {captions.map((c) => (
            <Caption key={c.text} progress={scrollYProgress} {...c} />
          ))}



          <div className="city__hud city__hud--bl">SYNC {String(pct).padStart(3, '0')}%</div>
          <div className="city__progress">
            <motion.div className="city__progress-bar" style={{ scaleY: barScale }} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
