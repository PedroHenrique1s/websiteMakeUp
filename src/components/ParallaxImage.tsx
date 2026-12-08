import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  /** Posição focal do recorte, ex.: "50% 30%" */
  focus?: string
  strength?: number
}

/** Imagem com deslocamento vertical leve e escala 1.04 → 1 ao entrar na viewport. */
export function ParallaxImage({ src, alt, className = '', focus = '50% 35%', strength = 7 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  const scale = useTransform(scrollYProgress, [0, 0.45], [1.04, 1])

  return (
    <div ref={ref} className={`relative overflow-hidden bg-sand ${className}`}>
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
