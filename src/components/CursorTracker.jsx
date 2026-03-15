import { useEffect, useRef } from 'react'

/** Thin ring cursor — desktop only, hidden on small mobile screens. */
export default function CursorTracker() {
  const ringRef = useRef(null)

  useEffect(() => {
    // Enable custom cursor only on desktop (lg: 1024px and above)
    const isDesktop = window.innerWidth >= 1024

    if (!isDesktop) return

    // Hide the default cursor globally on desktop
    document.body.style.cursor = 'none'

    const ring = ringRef.current
    if (!ring) return

    // Current rendered position (lerped)
    let rx = window.innerWidth / 2
    let ry = window.innerHeight / 2

    // Target position (raw mouse)
    let tx = rx
    let ty = ry

    let visible = false
    let rafId

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      if (!visible) {
        // Snap to position on first move so it doesn't slide in from center
        rx = tx
        ry = ty
        ring.style.opacity = '1'
        visible = true
      }
    }

    window.addEventListener('mousemove', onMove)

    const LERP = 0.12
    const SIZE = 22   // ring diameter in px

    function tick() {
      rx += (tx - rx) * LERP
      ry += (ty - ry) * LERP

      ring.style.transform = `translate(${rx - SIZE / 2}px, ${ry - SIZE / 2}px)`

      rafId = requestAnimationFrame(tick)
    }
    tick()

    // Scale ring up on hovering buttons / links
    const onEnter = () => ring.classList.add('scale-[1.7]')
    const onLeave = () => ring.classList.remove('scale-[1.7]')

    const interactables = document.querySelectorAll('a, button, [role="button"]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <div
      ref={ringRef}
      className="fixed top-0 left-0 z-[100000] pointer-events-none opacity-0 hidden lg:block"
      style={{
        width: 22,
        height: 22,
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.55)',
        transitionProperty: 'transform, opacity, scale',
        transitionDuration: '150ms',
        transitionTimingFunction: 'ease-out',
      }}
    />
  )
}
