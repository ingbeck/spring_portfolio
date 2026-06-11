import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Topbar from './components/Topbar'
import Hero from './components/Hero'
import Pipeline from './components/Pipeline'
import Stack from './components/Stack'
import Work from './components/Work'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      document.documentElement.classList.add('reduced')
      return
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.rv').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      <Topbar />
      <main>
        <Hero />
        <Pipeline />
        <Stack />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
