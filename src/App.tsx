import { useReducedMotion } from 'framer-motion'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const reduceMotion = useReducedMotion()
  useLenis(!reduceMotion)

  return (
    <>
      <main>
        <Hero />
        <Services />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <div className="grain" aria-hidden />
    </>
  )
}
