import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useCanHover } from '../hooks/useCanHover'
import { silk } from '../motion'

type Props = {
  src: string
  alt: string
  className?: string
  /** Posição focal do recorte, ex.: "50% 30%" */
  focus?: string
  strength?: number
}

/**
 * Desktop: deslocamento vertical leve e escala 1.04 → 1 ligados ao scroll.
 * Toque: uma única entrada suave (sem trabalho a cada frame de scroll).
 */
export function ParallaxImage(props: Props) {
  const canHover = useCanHover()
  return canHover ? <ScrollLinked {...props} /> : <RevealOnce {...props} />
}

// isolate + translateZ garantem o recorte dos cantos arredondados no Safari
const frame = 'relative overflow-hidden bg-sand isolate [transform:translateZ(0)]'

function ScrollLinked({ src, alt, className = '', focus = '50% 35%', strength = 7 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  const scale = useTransform(scrollYProgress, [0, 0.45], [1.04, 1])

  return (
    <div ref={ref} className={`${frame} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ y, scale, objectPosition: focus }}
        className="absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover will-change-transform"
      />
    </div>
  )
}

function RevealOnce({ src, alt, className = '', focus = '50% 35%' }: Props) {
  return (
    <div className={`${frame} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: focus }}
        initial={{ scale: 1.04, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.2, ease: silk }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  )
}
