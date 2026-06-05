'use client'
import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
          }
        })
      },
      { threshold: 0.12, rootMargin: '-30px' }
    )

    const els = document.querySelectorAll('[data-reveal],[data-reveal-left],[data-reveal-right]')
    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
