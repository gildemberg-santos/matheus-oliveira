import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export function HashScroll() {
  const { hash, pathname } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      // Páginas com carregamento lazy (ex.: Home) podem ainda não ter o alvo no DOM.
      let frame = 0
      let raf = 0
      const tryScroll = () => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        if (++frame < 30) raf = requestAnimationFrame(tryScroll)
      }
      raf = requestAnimationFrame(tryScroll)
      return () => cancelAnimationFrame(raf)
    }

    // Em navegação POP (back/forward), deixa o ScrollRestoration restaurar a posição.
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0 })
    }
  }, [hash, pathname, navigationType])

  return null
}
