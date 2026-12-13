import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'li' | 'span'
}

export const Reveal = ({ children, delay = 0, className, as = 'div' }: RevealProps) => {
  const reduce = useReducedMotion()
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.75, delay, ease: 'easeOut' }}
    >
      {children}
    </MotionTag>
  )
}

export const ImageReveal = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  sizes,
}: {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  sizes?: string
}) => {
  const reduce = useReducedMotion()
  return (
    <span className={`image-reveal ${className}`.trim()}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        sizes={sizes}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-5% 0px' }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
    </span>
  )
}
