import { useEffect, useRef } from 'react'

/**
 * Returns a ref to attach to a container.
 * When the element enters the viewport, the `visible` class is added.
 */
export default function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
        } else {
          // If you want them to hide when scrolling away, keep this:
          // el.classList.remove('visible')
        }
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    observer.observe(el)

    // Fallback for elements already in viewport at load
    setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        el.classList.add('visible')
      }
    }, 100)

    return () => observer.disconnect()
  }, [])

  return ref
}
