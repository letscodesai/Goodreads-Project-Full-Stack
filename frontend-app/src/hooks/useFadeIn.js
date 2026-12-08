import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// A small, reusable "fade + rise into place" entrance animation.
//
// Usage:
//   const ref = useFadeIn()
//   return <div ref={ref}>Hello</div>
//
// `deps` lets you re-run the animation when something changes (for
// example, re-playing it every time a new page loads). By default it
// only plays once, when the element first appears.
export default function useFadeIn({ delay = 0, y = 16, duration = 0.6, deps = [] } = {}) {
  const elementRef = useRef(null)

  useEffect(() => {
    if (!elementRef.current) return
    gsap.fromTo(
      elementRef.current,
      { opacity: 0, y },
      { opacity: 1, y: 0, duration, delay, ease: 'power2.out' },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return elementRef
}
