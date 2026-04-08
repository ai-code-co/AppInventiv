import Lenis from 'lenis'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (prefersReducedMotion.matches) return

  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    smoothTouch: false,
    wheelMultiplier: 0.95,
    touchMultiplier: 1,
  })

  let rafId = 0
  const raf = (time: number) => {
    lenis.raf(time)
    rafId = window.requestAnimationFrame(raf)
  }
  rafId = window.requestAnimationFrame(raf)

  const onResize = () => lenis.resize()
  window.addEventListener('resize', onResize, { passive: true })

  nuxtApp.hook('page:finish', () => {
    lenis.resize()
  })

  window.addEventListener(
    'beforeunload',
    () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      lenis.destroy()
    },
    { once: true },
  )
})
