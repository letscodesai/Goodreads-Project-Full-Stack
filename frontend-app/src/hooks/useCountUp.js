import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// Animates a number counting up from 0 to `value` whenever `value`
// changes — a small, simple "award site" touch for dashboard stats.
//
// Usage:
//   const displayValue = useCountUp(1248)
//   return <p>{displayValue}</p>
export default function useCountUp(value, { duration = 1.2, decimals = 0 } = {}) {
  const [display, setDisplay] = useState(0)
  const counter = useRef({ value: 0 })

  useEffect(() => {
    const target = counter.current
    gsap.to(target, {
      value,
      duration,
      ease: 'power2.out',
      onUpdate: () => setDisplay(target.value),
    })
  }, [value, duration])

  return decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString()
}
