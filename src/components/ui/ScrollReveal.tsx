'use client'

import React, {
  Children,
  type ReactNode,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
} from 'react'

import { loadGsapCore, onFirstInteraction, shouldReduceMotion } from '@/lib/gsap-loader'

const SCRUB_SPAN = 0.5
const RISE_MASK = 'inset(-1em -1em -0.15em -1em)'

const clampToScroll = (position: string) =>
  position && !position.startsWith('clamp(') ? `clamp(${position})` : position

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1)
const smooth = (value: number) => value * value * (3 - 2 * value)
const easeOut = (value: number) => 1 - Math.pow(1 - value, 3)
const easeBack = (value: number, overshoot: number) => {
  const shifted = value - 1
  return (
    1 +
    (overshoot + 1) * shifted * shifted * shifted +
    overshoot * shifted * shifted
  )
}
const glowAt = (t: number) =>
  t <= 0 || t >= 1
    ? 0
    : t < 0.35
      ? smooth(t / 0.35)
      : 1 - smooth((t - 0.35) / 0.65)

export type ScrollRevealProps = {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  id?: string
  scrollContainerRef?: RefObject<HTMLElement | null>
  enableBlur?: boolean
  baseOpacity?: number
  baseRotation?: number
  blurStrength?: number
  baseOffset?: number
  stagger?: number
  smoothing?: number
  splitBy?: 'words' | 'chars' | 'lines'
  effect?: 'fade' | 'rise' | 'flip' | 'scale'
  mode?: 'scrub' | 'enter'
  duration?: number
  highlightColor?: string | null
  containerClassName?: string
  textClassName?: string
  rotationEnd?: string
  wordAnimationEnd?: string
}

type PieceLook = {
  effect: 'fade' | 'rise' | 'flip' | 'scale'
  masked: boolean
  baseOpacity: number
  blur: number
  offset: number
  highlightColor: string
}

function paintPiece(piece: HTMLElement, t: number, look: PieceLook) {
  let reveal = t
  let fadeIn = t
  let motion = ''

  if (look.effect === 'rise') {
    reveal = easeOut(t)
    fadeIn = clamp01(reveal * 1.25)
    if (reveal < 1) {
      motion = look.masked
        ? `translateY(${((1 - reveal) * 100).toFixed(2)}%) translateY(${((1 - reveal) * 0.2).toFixed(3)}em)`
        : `translateY(${((1 - reveal) * 0.8).toFixed(3)}em)`
    }
  } else if (look.effect === 'flip') {
    reveal = easeBack(t, 1.2)
    fadeIn = clamp01(t * 2)
    if (t < 1) {
      motion = `perspective(6em) rotateX(${((1 - reveal) * 90).toFixed(2)}deg)`
    }
  } else if (look.effect === 'scale') {
    reveal = easeBack(t, 1.6)
    fadeIn = clamp01(t * 1.6)
    if (t < 1) {
      motion = `scale(${(0.35 + 0.65 * reveal).toFixed(4)})`
    }
  }

  if (look.highlightColor) {
    fadeIn = Math.max(fadeIn, clamp01(t / 0.35))
  }

  const settle = clamp01(reveal)
  const lift = look.offset * (1 - settle)

  piece.style.opacity =
    t >= 1 ? '' : (look.baseOpacity + (1 - look.baseOpacity) * fadeIn).toFixed(3)
  piece.style.transform = [
    lift ? `translateY(${lift.toFixed(2)}px)` : '',
    motion,
  ]
    .filter(Boolean)
    .join(' ')
  piece.style.filter =
    look.blur && settle < 1
      ? `blur(${(look.blur * (1 - settle)).toFixed(2)}px)`
      : ''

  if (look.highlightColor) {
    const glow = glowAt(t)
    piece.style.color =
      glow > 0.002
        ? `color-mix(in srgb, ${look.highlightColor} ${(glow * 100).toFixed(1)}%, currentColor)`
        : ''
  }
}

/** Scroll-driven word/char/line text reveal powered by GSAP ScrollTrigger. */
export function ScrollReveal({
  children,
  as: Tag = 'h2',
  id,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  baseOffset = 0,
  stagger = 0.05,
  smoothing = 0,
  splitBy = 'words',
  effect = 'fade',
  mode = 'scrub',
  duration = 0.8,
  highlightColor = '',
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null)
  const textRef = useRef<HTMLSpanElement | null>(null)

  const text = useMemo(() => {
    const parts = Children.toArray(children)
    return parts.every(
      (part) => typeof part === 'string' || typeof part === 'number',
    )
      ? parts.join('')
      : null
  }, [children])

  const safeHighlight = highlightColor ?? ''

  useEffect(() => {
    const el = containerRef.current
    const textEl = textRef.current
    if (!el || !textEl) return undefined
    if (scrollContainerRef && !scrollContainerRef.current) return undefined
    if (shouldReduceMotion()) {
      return undefined
    }

    let cancelled = false
    let cleanupFn: (() => void) | null = null
    let observer: IntersectionObserver | null = null
    let cancelInteraction: (() => void) | null = null

    const init = async () => {
      const { gsap, ScrollTrigger } = await loadGsapCore()
      if (cancelled || !el.isConnected) return

      if (text !== null) {
        const frag = document.createDocumentFragment()
        for (const token of text.split(/(\s+)/)) {
          if (token.trim() === '') {
            frag.appendChild(document.createTextNode(token))
          } else {
            const wordSpan = document.createElement('span')
            wordSpan.className = 'scroll-reveal-word'
            if (splitBy === 'chars') {
              for (const ch of Array.from(token)) {
                const pieceSpan = document.createElement('span')
                pieceSpan.className = 'scroll-reveal-piece'
                pieceSpan.textContent = ch
                wordSpan.appendChild(pieceSpan)
              }
            } else {
              const pieceSpan = document.createElement('span')
              pieceSpan.className = 'scroll-reveal-piece'
              pieceSpan.textContent = token
              wordSpan.appendChild(pieceSpan)
            }
            frag.appendChild(wordSpan)
          }
        }
        textEl.replaceChildren(frag)
      }

      const scroller = scrollContainerRef?.current || window
      const wrappers = Array.from(
        el.querySelectorAll<HTMLElement>('.scroll-reveal-word'),
      )
      const pieces = wrappers.length
        ? Array.from(el.querySelectorAll<HTMLElement>('.scroll-reveal-piece'))
        : [textEl]
      const viewportHeight = () =>
        scroller instanceof HTMLElement
          ? scroller.clientHeight
          : window.innerHeight
      const scrub = smoothing > 0 ? smoothing : true
      const span = mode === 'enter' ? Math.max(0.05, duration) : SCRUB_SPAN
      const gap = Math.max(0, stagger)
      const look: PieceLook = {
        effect,
        masked: effect === 'rise' && wrappers.length > 0,
        baseOpacity,
        blur: enableBlur ? blurStrength : 0,
        offset: baseOffset,
        highlightColor: safeHighlight,
      }
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const order = pieces.map((_, index) => index)
        const last = pieces.map(() => -1)
        const state = { p: 0 }
        let count = pieces.length

        const measure = () => {
          if (splitBy !== 'lines' || !wrappers.length) return
          let line = -1
          let top = -Infinity
          wrappers.forEach((wrapper, index) => {
            const next = wrapper.offsetTop
            if (Math.abs(next - top) > 2) {
              line += 1
              top = next
            }
            order[index] = line
          })
          count = line + 1
        }

        const total = () => span + Math.max(0, count - 1) * gap

        const render = () => {
          const at = state.p * total()
          pieces.forEach((piece, index) => {
            const t = clamp01((at - (order[index] ?? index) * gap) / span)
            if (t === last[index]) return
            last[index] = t
            paintPiece(piece, t, look)
          })
        }

        measure()
        pieces.forEach((piece) => {
          piece.style.willChange =
            pieces.length > 80
              ? ''
              : effect === 'fade' && !baseOffset
                ? 'opacity'
                : 'opacity, transform'
          piece.style.transformOrigin = effect === 'flip' ? '50% 100%' : ''
        })
        if (look.masked) {
          wrappers.forEach((wrapper) => {
            wrapper.style.clipPath = RISE_MASK
          })
        }
        render()

        if (mode === 'enter') {
          let played = false
          const play = () => {
            if (played) return
            played = true
            gsap.to(state, {
              p: 1,
              duration: total(),
              ease: 'none',
              onUpdate: render,
            })
            if (baseRotation) {
              gsap.to(el, {
                rotate: 0,
                duration: Math.min(total(), 1.4),
                ease: 'power3.out',
              })
            }
          }
          const startAt = () => {
            const view = viewportHeight()
            const top =
              el.getBoundingClientRect().top -
              (scroller instanceof HTMLElement
                ? scroller.getBoundingClientRect().top +
                  scroller.clientTop -
                  scroller.scrollTop
                : -window.scrollY)
            const raw = top - view + 0.2 * Math.min(el.offsetHeight, view)
            return Math.min(raw, ScrollTrigger.maxScroll(scroller) - 1)
          }
          if (baseRotation) {
            gsap.set(el, { transformOrigin: '0% 50%', rotate: baseRotation })
          }
          ScrollTrigger.create({
            trigger: el,
            scroller,
            start: startAt,
            onEnter: play,
            onLeave: play,
            onRefresh: (self) => {
              if (self.progress > 0) play()
            },
          })
        } else {
          if (baseRotation) {
            gsap.fromTo(
              el,
              { transformOrigin: '0% 50%', rotate: baseRotation },
              {
                ease: 'none',
                rotate: 0,
                scrollTrigger: {
                  trigger: el,
                  scroller,
                  start: 'top bottom',
                  end: clampToScroll(rotationEnd),
                  scrub,
                },
              },
            )
          }
          gsap.to(state, {
            p: 1,
            ease: 'none',
            onUpdate: render,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: () =>
                `top bottom-=${0.2 * Math.min(el.offsetHeight, viewportHeight())}`,
              end: clampToScroll(wordAnimationEnd),
              scrub,
            },
          })
        }

        const resizeObserver =
          splitBy === 'lines' && typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(() => {
                measure()
                last.fill(-1)
                render()
              })
            : null
        resizeObserver?.observe(textEl)

        return () => {
          resizeObserver?.disconnect()
          pieces.forEach((piece) => {
            piece.style.opacity = ''
            piece.style.transform = ''
            piece.style.transformOrigin = ''
            piece.style.filter = ''
            piece.style.color = ''
            piece.style.willChange = ''
          })
          wrappers.forEach((wrapper) => {
            wrapper.style.clipPath = ''
          })
        }
      })

      cleanupFn = () => {
        mm.revert()
        if (text !== null) {
          textEl.textContent = text
        }
      }
    }

    cancelInteraction = onFirstInteraction(() => {
      if (cancelled) return
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              observer?.disconnect()
              observer = null
              void init()
            }
          },
          { rootMargin: '180px 0px' },
        )
        observer.observe(el)
      } else {
        void init()
      }
    })

    return () => {
      cancelled = true
      cancelInteraction?.()
      observer?.disconnect()
      cleanupFn?.()
    }
  }, [
    scrollContainerRef,
    text,
    splitBy,
    effect,
    mode,
    duration,
    safeHighlight,
    enableBlur,
    baseOpacity,
    baseRotation,
    blurStrength,
    baseOffset,
    stagger,
    smoothing,
    rotationEnd,
    wordAnimationEnd,
  ])

  const setRef = (node: HTMLElement | null) => {
    containerRef.current = node
  }

  const supportsAriaLabel =
    Tag === 'h1' || Tag === 'h2' || Tag === 'h3'

  return (
    <Tag
      ref={setRef}
      id={id}
      className={`scroll-reveal ${containerClassName}`.trim()}
      aria-label={supportsAriaLabel ? (text ?? undefined) : undefined}
    >
      <span
        ref={textRef}
        className={`scroll-reveal-text ${textClassName}`.trim()}
        aria-hidden={supportsAriaLabel && text !== null ? true : undefined}
      >
        {children}
      </span>
    </Tag>
  )
}

export default ScrollReveal
