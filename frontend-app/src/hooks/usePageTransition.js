import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'

// Plays a quick fade-and-rise animation every time the route changes,
// so navigating between pages feels a little more alive than an
// instant swap. Attach the returned ref to the element that wraps
// each page's content (see layouts/MainLayout.jsx).
export default function usePageTransition() {
  const location = useLocation()
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
    )
  }, [location.pathname])

  return containerRef
}
