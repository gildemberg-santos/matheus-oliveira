import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'
import { SITE, NAV_ITEMS } from '@/constants/site'
import { ExternalLink } from '@/components/shared/ExternalLink'
import { Container } from '@/components/ui/Container'
import { useUIStore } from '@/context/ui-store'
import { cn } from '@/utils/cn'
import type { NavItem } from '@/types/content'

export function Navbar() {
  const { mobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore()
  const location = useLocation()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const isItemActive = (item: NavItem) =>
    item.hash
      ? location.pathname === '/' && location.hash === `#${item.hash}`
      : location.pathname === item.href

  useEffect(() => {
    closeMobileMenu()
  }, [location.pathname, location.hash, closeMobileMenu])

  useEffect(() => {
    if (!mobileMenuOpen) return
    closeButtonRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen, closeMobileMenu])

  return (
    <header className="py-6">
      <Container className="flex items-start justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[var(--target-min)] flex-col no-underline"
          aria-label={`${SITE.role} ${SITE.name} — página inicial`}
        >
          <span className="text-text-secondary mb-1 text-[0.8125rem] tracking-[0.12em]">
            {SITE.role}
          </span>
          <span className="text-xl leading-tight font-bold">{SITE.name}</span>
        </Link>

        <button
          type="button"
          className="inline-flex min-h-[var(--target-min)] items-center justify-center rounded p-2 text-2xl md:hidden"
          aria-controls="site-nav"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
        </button>

        <nav
          id="site-nav"
          aria-label="Navegação principal"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <ExternalLink
                key={item.label}
                href={item.href}
                className="inline-flex min-h-[var(--target-min)] items-center text-[1.0625rem] no-underline hover:underline"
              >
                {item.label}
              </ExternalLink>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                aria-current={isItemActive(item) ? 'location' : undefined}
                className={cn(
                  'inline-flex min-h-[var(--target-min)] items-center text-[1.0625rem] no-underline hover:underline',
                  isItemActive(item) && 'underline decoration-2',
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </Container>

      {/* Mobile drawer */}
      <div
        className={cn('fixed inset-0 z-50 md:hidden', mobileMenuOpen ? '' : 'pointer-events-none')}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen ? true : undefined}
      >
        <div
          className={cn(
            'absolute inset-0 bg-black/40 transition-opacity',
            mobileMenuOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={closeMobileMenu}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className={cn(
            'bg-bg-page absolute top-0 right-0 h-full w-[min(20rem,85vw)] p-6 shadow-xl transition-transform',
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="mb-8 flex justify-end">
            <button
              ref={closeButtonRef}
              type="button"
              className="min-h-[var(--target-min)] min-w-[var(--target-min)] text-2xl"
              onClick={closeMobileMenu}
              aria-label="Fechar menu"
            >
              <HiX aria-hidden="true" />
            </button>
          </div>
          <div className="grid gap-2">
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <ExternalLink
                  key={item.label}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex min-h-[var(--target-min)] items-center text-lg no-underline hover:underline"
                >
                  {item.label}
                </ExternalLink>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMobileMenu}
                  aria-current={isItemActive(item) ? 'location' : undefined}
                  className={cn(
                    'flex min-h-[var(--target-min)] items-center text-lg no-underline hover:underline',
                    isItemActive(item) && 'underline decoration-2',
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </aside>
      </div>
    </header>
  )
}
