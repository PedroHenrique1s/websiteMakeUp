import { motion } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { silk } from '../motion'

type Props = {
  lines: ReactNode[]
  as?: ElementType
  className?: string
  lineClassName?: string
  delay?: number
  /** Anima ao montar em vez de ao entrar na viewport (Hero). */
  immediate?: boolean
}

/** Revela cada linha de um título por trás de uma máscara. */
export function RevealText({ lines, as: Tag = 'h2', className, lineClassName, delay = 0, immediate }: Props) {
  const trigger = immediate
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }

  return (
    <Tag className={className}>
      <motion.span className="block" initial="hidden" {...trigger} transition={{ staggerChildren: 0.11, delayChildren: delay }}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pt-[0.12em] -mt-[0.12em] pb-[0.2em] -mb-[0.2em]">
            <motion.span
              className={`block will-change-transform ${lineClassName ?? ''}`}
              variants={{
                hidden: { y: '108%' },
                show: { y: '0%', transition: { duration: 1.1, ease: silk } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
