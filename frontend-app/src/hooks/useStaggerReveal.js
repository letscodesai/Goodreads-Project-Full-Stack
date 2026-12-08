import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Fades in a group of sibling elements one after another (a "stagger").
// This is the classic award-site touch for a grid of cards.
//
// Usage:
//   const gridRef = useStaggerReveal('.reveal-item', [books])
//   return (
//     <div ref={gridRef}>
//       {books.map((b) => <div className="reveal-item" key={b.id}>...</div>)}
//     </div>
//   )
//
// `childSelector` targets the elements to animate inside the container.
// `deps` should include whatever data makes the list change (so the
// animation replays when a new page/filter/search result appears).
export default function useStaggerReveal(childSelector, deps = []) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return
    const items = containerRef.current.querySelectorAll(childSelector)
    if (items.length === 0) return

    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.06,
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return containerRef
}
