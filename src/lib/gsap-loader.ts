type LoadedGsapCore = {
  gsap: typeof import('gsap').gsap
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
}

type LoadedGsap = LoadedGsapCore & {
  SplitText: typeof import('gsap/SplitText').SplitText
}

declare global {
  interface Window {
    __ogsScrollTriggerUpdate?: () => void
  }
}

let gsapCorePromise: Promise<LoadedGsapCore> | null = null
let gsapFullPromise: Promise<LoadedGsap> | null = null

/** Lazily loads and registers GSAP + ScrollTrigger once on demand. */
export function loadGsapCore(): Promise<LoadedGsapCore> {
  if (!gsapCorePromise) {
    gsapCorePromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapMod, stMod]) => {
        const gsap = gsapMod.gsap
        const ScrollTrigger = stMod.ScrollTrigger
        gsap.registerPlugin(ScrollTrigger)
        if (typeof window !== 'undefined') {
          window.__ogsScrollTriggerUpdate = () => ScrollTrigger.update()
        }
        return { gsap, ScrollTrigger }
      },
    )
  }
  return gsapCorePromise
}

/** Lazily loads and registers GSAP, ScrollTrigger, and SplitText once on demand. */
export function loadGsap(): Promise<LoadedGsap> {
  if (!gsapFullPromise) {
    gsapFullPromise = Promise.all([loadGsapCore(), import('gsap/SplitText')]).then(
      ([core, splitMod]) => {
        const SplitText = splitMod.SplitText
        core.gsap.registerPlugin(SplitText)
        return { ...core, SplitText }
      },
    )
  }
  return gsapFullPromise
}

/** Returns true if user prefers reduced motion or enabled data-saver / 2g connection. */
export function shouldReduceMotion(): boolean {
  if (typeof window === 'undefined') return true
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  if (nav.connection?.saveData) return true
  return false
}

let interactionReady = false
const interactionListeners = new Set<() => void>()
let listeningForInteraction = false

/** Defers heavy animation setup until first user scroll, touch, wheel, or pointer movement. */
export function onFirstInteraction(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  if (interactionReady || window.scrollY > 4) {
    interactionReady = true
    cb()
    return () => {}
  }

  interactionListeners.add(cb)

  if (!listeningForInteraction) {
    listeningForInteraction = true
    const activate = () => {
      if (interactionReady) return
      interactionReady = true
      window.removeEventListener('scroll', activate)
      window.removeEventListener('wheel', activate)
      window.removeEventListener('touchstart', activate)
      window.removeEventListener('pointermove', activate)
      window.removeEventListener('keydown', activate)
      interactionListeners.forEach((fn) => fn())
      interactionListeners.clear()
    }
    window.addEventListener('scroll', activate, { passive: true, once: true })
    window.addEventListener('wheel', activate, { passive: true, once: true })
    window.addEventListener('touchstart', activate, { passive: true, once: true })
    window.addEventListener('pointermove', activate, { passive: true, once: true })
    window.addEventListener('keydown', activate, { passive: true, once: true })
  }

  return () => {
    interactionListeners.delete(cb)
  }
}
