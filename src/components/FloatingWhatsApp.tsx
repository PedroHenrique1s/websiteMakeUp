import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { messages, whatsappLink } from '../config'
import { silk } from '../motion'
import { WhatsAppIcon } from './WhatsAppIcon'

/** Aparece suavemente depois que a visitante passa da Hero. */
export function FloatingWhatsApp() {
  const { scrollY } = useScroll()
  const [pastHero, setPastHero] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const heroHeight = document.getElementById('inicio')?.offsetHeight ?? window.innerHeight
    const next = y > heroHeight * 0.85
    if (next !== pastHero) setPastHero(next)
  })

  return (
    <AnimatePresence>
      {pastHero && (
        <motion.a
          key="fab"
          href={whatsappLink(messages.floating)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com Isabelly no WhatsApp"
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          transition={{ duration: 0.7, ease: silk }}
          className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 flex h-14 items-center gap-3 rounded-full border border-espresso/10 bg-linen pl-4 pr-4 text-espresso lg:bg-linen/85 lg:backdrop-blur-md transition-colors duration-500 ease-silk hover:bg-espresso hover:text-linen lg:right-10 lg:bottom-10 lg:pr-6"
        >
          <span className="flex size-6 items-center justify-center text-rose transition-colors duration-500 group-hover:text-nude">
            <WhatsAppIcon className="size-[1.2rem]" />
          </span>
          <span className="label hidden lg:inline">Agendar em casa</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
