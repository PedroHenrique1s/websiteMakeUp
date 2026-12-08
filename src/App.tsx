import { useReducedMotion } from 'framer-motion'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { useCanHover } from './hooks/useCanHover'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const reduceMotion = useReducedMotion()
  const canHover = useCanHover()
  // Lenis só com mouse; no toque a rolagem nativa do celular já é a mais fluida
  useLenis(canHover && !reduceMotion)

  return (
    <>
      <main>
        <Hero />
        <Services />
      </main>
      <Footer />
      <FloatingWhatsApp />
      {canHover && <div className="grain" aria-hidden />}
    </>
  )
}
