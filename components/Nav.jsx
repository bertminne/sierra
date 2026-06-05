'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <Link href="/" className="nav-logo">
        Sierra
        <sub className="nav-logo-sub">Koffie &amp; Cadeaus</sub>
      </Link>

      <ul className="nav-links">
        <li><a href="#over">Ons verhaal</a></li>
        <li><a href="#aanbod">Aanbod</a></li>
        <li><a href="#makers">Makers</a></li>
        <li><a href="#evenementen">Evenementen</a></li>
        <li><a href="#bezoek" className="nav-cta">Bezoek ons</a></li>
      </ul>
    </nav>
  )
}
