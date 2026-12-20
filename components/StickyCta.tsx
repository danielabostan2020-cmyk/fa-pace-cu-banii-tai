'use client'

import { useEffect, useRef } from 'react'
import { BUTON_LISTA, LINK_LUNAR, MEMBERSHIP_DESCHIS } from './membershipConfig'

export default function StickyCta() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const hero = document.getElementById('hero')
    const closing = document.getElementById('closing')

    const update = () => {
      if (!hero || !closing) return
      const heroBottom = hero.getBoundingClientRect().bottom
      const closingTop = closing.getBoundingClientRect().top
      const wh = window.innerHeight
      if (heroBottom > 80 || closingTop < wh - 80) {
        el.style.opacity = '0'
        el.style.pointerEvents = 'none'
      } else {
        el.style.opacity = '1'
        el.style.pointerEvents = 'auto'
      }
    }

    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div id="sticky-cta" ref={ref}>
      <a href={LINK_LUNAR}>{MEMBERSHIP_DESCHIS ? 'Vreau să încep, 197 RON / lună' : BUTON_LISTA}</a>
    </div>
  )
}
