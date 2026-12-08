import { motion, useScroll, useTransform } from 'framer-motion'
import { messages } from '../config'
import { useCanHover } from '../hooks/useCanHover'
import { silk } from '../motion'
import { RevealText } from './RevealText'
import { WhatsAppButton } from './WhatsAppButton'

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: silk, delay },
})

export function Hero() {
  const canHover = useCanHover()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 900], [0, 90])
  const nameY = useTransform(scrollY, [0, 900], [0, -40])
  // No toque, nada fica atrelado ao scroll: rolagem nativa e leve
  const parallax = canHover

  return (
    <section id="inicio" className="gutter relative flex min-h-svh flex-col pb-10 pt-5 lg:pb-14">
      {/* Barra superior */}
      <motion.header {...fade(1.4)} className="flex items-center justify-between pb-6 lg:pb-10">
        <span className="font-serif text-2xl italic text-rose">ib</span>
        <span className="label text-taupe">Maquiagem profissional</span>
        <a href="#producoes" className="label text-espresso">
          Produções
        </a>
      </motion.header>

      <div className="hero-grid flex-1">
        {/* Nome */}
        <motion.div style={parallax ? { y: nameY } : undefined} className="area-name relative z-10 lg:self-end">
          <motion.p {...fade(0.9)} className="label mb-4 hidden text-taupe lg:block">
            Beleza · Técnica · Cuidado
          </motion.p>
          <RevealText
            as="h1"
            immediate
            delay={0.35}
            className="display text-[clamp(4.1rem,20vw,6.5rem)] text-espresso lg:text-[clamp(7rem,11.5vw,11.5rem)]"
            lines={[
              'Isabelly',
              <span className="block pl-[14%] italic text-rose lg:pl-[22%]">Bianchi</span>,
            ]}
          />
        </motion.div>

        {/* Retrato em moldura orgânica (arco) */}
        <div className="area-image relative -mt-6 ml-auto w-[82%] sm:w-[62%] lg:mt-0 lg:w-full lg:self-stretch">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: silk, delay: 0.9 }}
            className="absolute -inset-2.5 rounded-t-[999px] border border-clay/40 lg:-inset-3.5"
          />
          <div className="relative h-[46svh] overflow-hidden rounded-t-[999px] bg-sand lg:h-full lg:min-h-[34rem]">
            <motion.div
              className="absolute inset-0"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 1.5, ease: silk, delay: 0.1 }}
            >
              <motion.img
                src="/images/isabelly.jpg"
                alt="Retrato de Isabelly Bianchi, maquiadora"
                fetchPriority="high"
                style={parallax ? { y: imageY } : undefined}
                initial={{ scale: 1.18 }}
                animate={{ scale: 1.06 }}
                transition={{ duration: 2.2, ease: silk, delay: 0.1 }}
                className="absolute inset-0 h-full w-full object-cover object-[58%_42%] will-change-transform"
              />
            </motion.div>
          </div>
          <motion.span
            {...fade(1.5)}
            className="label absolute -left-7 bottom-6 hidden origin-bottom-left -rotate-90 text-taupe sm:block"
          >
            Retrato — Isabelly Bianchi
          </motion.span>
        </div>

        {/* Texto + CTA */}
        <div className="area-copy relative z-10 pt-8 lg:max-w-xl lg:self-end lg:pt-12">
          <motion.div {...fade(1.0)} className="flex items-baseline gap-4">
            <span className="mb-[0.35em] h-px w-10 shrink-0 bg-clay" aria-hidden />
            <p className="leading-none">
              <span className="label block pb-2 text-taupe">Atendimento exclusivo</span>
              <span className="font-serif text-[2.1rem] italic text-rose lg:text-[2.6rem]">a domicílio</span>
            </p>
          </motion.div>

          <motion.p {...fade(1.15)} className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-taupe">
            Você escolhe o lugar, eu levo o atendimento completo. Maquiagem com técnica e acabamento
            impecável, sem precisar sair de casa.
          </motion.p>

          <motion.div {...fade(1.3)} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <WhatsAppButton message={messages.general}>Agendar em casa</WhatsAppButton>
            <a href="#producoes" className="label self-center text-espresso sm:self-auto">
              Ver produções
            </a>
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <motion.div {...fade(1.9)} className="mt-10 hidden items-center gap-4 lg:flex" aria-hidden>
        <span className="relative block h-12 w-px overflow-hidden bg-espresso/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-rose"
            animate={{ y: ['-100%', '300%'] }}
            transition={{ duration: 2.4, ease: silk, repeat: Infinity, repeatDelay: 0.4 }}
          />
        </span>
        <span className="label text-taupe">Role para descobrir</span>
      </motion.div>
    </section>
  )
}
