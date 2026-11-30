import { Outlet, ScrollRestoration } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { HashScroll } from '@/components/shared/HashScroll'
import { SkipLink } from '@/components/shared/SkipLink'

export function Layout() {
  return (
    <div id="topo" className="bg-bg-page text-text-primary min-h-screen">
      <SkipLink />
      <HashScroll />
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
