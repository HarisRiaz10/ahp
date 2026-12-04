import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { APP_LOGIN_URL, PARENT_SITE_URL, SECTIONS } from '@/siteConfig'
import styles from './NavBar.module.css'

// The home page section currently being read, so its link can be marked.
function useActiveSection() {
  const { pathname } = useLocation()
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4
      const current = SECTIONS.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect()
        return box !== undefined && box.top <= line && box.bottom > line
      })
      setActive(current?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  return active
}

const closeMenu = (event: MouseEvent<Element>) => event.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover()

export function NavBar() {
  const active = useActiveSection()

  const sectionLinks = (className: string, onClick?: typeof closeMenu) =>
    SECTIONS.map(({ id, label }) => (
      <Link key={id} to={`/#${id}`} className={className} onClick={onClick} aria-current={active === id ? 'location' : undefined}>
        {label}
      </Link>
    ))

  return (
    <>
      <div className={styles.topBar}>
        <div className="container">
          <a href={PARENT_SITE_URL} className={styles.back}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Al Hilal Projects
          </a>
        </div>
      </div>

      <header className={styles.bar}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.brand} aria-label="AHP IT Navigator home">
            <picture>
              <source media="(max-width: 560px)" srcSet="/icon-192.png" width="34" height="34" />
              <img className={styles.logo} src="/logo.png" alt="" width="720" height="128" />
            </picture>
          </Link>

          <nav className={styles.sections} aria-label="Primary">
            {sectionLinks(styles.link)}
          </nav>

          <div className={styles.actions}>
            <a href={APP_LOGIN_URL} className={styles.login}>
              Login
            </a>
            <Link to="/request-demo" className={styles.cta}>
              Request a demo
            </Link>
            <button type="button" className={styles.toggle} popoverTarget="site-menu" aria-label="Menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* A native popover: Escape, outside clicks and focus order come from the browser. */}
        <nav id="site-menu" popover="auto" className={styles.menu} aria-label="Menu">
          <button type="button" className={styles.close} popoverTarget="site-menu" popoverTargetAction="hide" aria-label="Close menu">
            ×
          </button>
          {sectionLinks(styles.menuLink, closeMenu)}
          <a href={APP_LOGIN_URL} className={styles.menuLink}>
            Login
          </a>
          <Link to="/request-demo" className={styles.menuCta} onClick={closeMenu}>
            Request a demo
          </Link>
        </nav>
      </header>
    </>
  )
}
