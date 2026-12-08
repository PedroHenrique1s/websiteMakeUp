import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'

/** Linha de 1px que se desenha conforme o progresso do scroll. */
export function Hairline({ className = '', tone = 'bg-espresso/15' }: { className?: string; tone?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 45%'] })
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <div ref={ref} className={`h-px w-full ${className}`} aria-hidden>
      <motion.div className={`h-px w-full origin-left ${tone}`} style={{ scaleX }} />
    </div>
  )
}
