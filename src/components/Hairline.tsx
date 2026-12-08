import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { useCanHover } from '../hooks/useCanHover'
import { silk } from '../motion'

/** Linha de 1px que se desenha conforme o progresso do scroll. */
export function Hairline({ className = '', tone = 'bg-espresso/15' }: { className?: string; tone?: string }) {
  const canHover = useCanHover()
  if (!canHover) {
    return (
      <div className={`h-px w-full ${className}`} aria-hidden>
        <motion.div
          className={`h-px w-full origin-left ${tone}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.4, ease: silk }}
        />
      </div>
    )
  }
  return <ScrollHairline className={className} tone={tone} />
}

function ScrollHairline({ className, tone }: { className: string; tone: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 45%'] })
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <div ref={ref} className={`h-px w-full ${className}`} aria-hidden>
      <motion.div className={`h-px w-full origin-left ${tone}`} style={{ scaleX }} />
    </div>
  )
}
