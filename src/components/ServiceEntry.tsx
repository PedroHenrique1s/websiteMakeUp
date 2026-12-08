import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useId, useRef, useState } from 'react'
import { messages } from '../config'
import type { Service } from '../data/services'
import { useCanHover } from '../hooks/useCanHover'
import { silk } from '../motion'
import { ParallaxImage } from './ParallaxImage'
import { RevealText } from './RevealText'
import { WhatsAppButton } from './WhatsAppButton'

export function ServiceEntry({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const canHover = useCanHover()
  const inView = useInView(ref, { amount: 0.3 })
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const panelId = useId()

  // Desktop: abre no hover/foco. Toque: abre quando o serviço entra na tela.
  const open = pinned || (canHover ? hovered : inView)
  const flip = index % 2 === 1
  const [first, ...rest] = service.name.split(' ')

  return (
    <article
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false)
      }}
      className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8"
    >
      <div
        className={`relative lg:col-span-5 ${
          flip ? 'ml-[12%] lg:order-2 lg:col-start-8 lg:ml-0' : 'mr-[12%] lg:col-start-1 lg:mr-0'
        }`}
      >
        <ParallaxImage
          src={service.image}
          alt={service.alt}
          focus="50% 36%"
          className={`aspect-[4/5] lg:aspect-[4/5.3] ${flip ? 'rounded-tl-[7rem]' : 'rounded-tr-[7rem]'}`}
        />
        <span
          aria-hidden
          className={`display pointer-events-none absolute -bottom-7 text-[5.5rem] italic text-clay/80 lg:-bottom-10 lg:text-[8rem] ${
            flip ? '-left-4 lg:-left-16' : '-right-4 lg:-right-16'
          }`}
        >
          {service.number}
        </span>
      </div>

      <div className={`lg:col-span-6 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
        <p className="label text-clay">{service.kicker}</p>
        <RevealText
          as="h3"
          className="display mt-4 text-[clamp(3rem,13vw,5.5rem)]"
          lines={[first, <em className="text-rose">{rest.join(' ')}</em>]}
        />
        <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-taupe">{service.description}</p>

        <button
          type="button"
          onClick={() => setPinned((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="label mt-7 flex min-h-11 items-center gap-3 text-espresso"
        >
          <span className="relative block size-3" aria-hidden>
            <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
            <motion.span
              className="absolute inset-y-0 left-1/2 w-px bg-current"
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: 0.5, ease: silk }}
            />
          </span>
          {open ? 'Detalhes da produção' : 'Ver detalhes'}
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.8, ease: silk }}
              className="overflow-hidden"
            >
              <div className="max-w-lg pt-4">
                <div className="h-px w-full bg-espresso/15" />
                <div className="grid gap-7 pt-6 sm:grid-cols-2 sm:gap-10">
                  <div>
                    <p className="label text-taupe">O que inclui</p>
                    <ul className="mt-3 space-y-2.5">
                      {service.includes.map((item) => (
                        <li key={item} className="flex gap-3 leading-snug">
                          <span className="mt-[0.65em] h-px w-3 shrink-0 bg-clay" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label text-taupe">Ocasião ideal</p>
                    <p className="mt-3 font-serif text-[1.35rem] italic leading-snug text-rose">{service.occasion}</p>
                    {service.duration && <p className="mt-3 text-sm text-taupe">Tempo médio: {service.duration}</p>}
                  </div>
                </div>
                <WhatsAppButton variant="quiet" message={messages.service(service.name)} className="mt-8">
                  Consultar disponibilidade no WhatsApp
                </WhatsAppButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}
