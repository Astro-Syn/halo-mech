import { motion } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1] // smooth "expo out"


export function Reveal({ children, delay = 0, y = 40, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

/** Container that staggers its <RevealItem> children into view. */
export function RevealGroup({ children, className, stagger = 0.15, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  )
}

const itemVariants = {
  hidden: { opacity: 0, y: 50, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
}

export function RevealItem({ children, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={itemVariants} {...rest}>
      {children}
    </Tag>
  )
}
