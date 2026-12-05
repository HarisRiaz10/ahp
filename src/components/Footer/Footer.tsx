import { Link, useLocation } from 'react-router-dom'
import { APP_LOGIN_URL, CONTACT_EMAIL, PARENT_SITE_URL, SECTIONS } from '@/siteConfig'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { pathname } = useLocation()
  const legal = (
    <div className={styles.legal}>
      <p className="container">
        © {YEAR} <a href={PARENT_SITE_URL}>Al Hilal Projects</a>. All rights reserved.
      </p>
    </div>
  )

  // The demo form should fit on one screen, so that page keeps only the legal strip.
  if (pathname.startsWith('/request-demo')) return <footer className={styles.slim}>{legal}</footer>

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.brand} aria-label="AHP IT Navigator home">
            <img className={styles.logo} src="/logo.png" alt="" width="720" height="128" />
          </Link>
          <p className={styles.tagline}>Unified IT asset, cybersecurity and compliance management in one platform.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
            Email our team
          </a>
        </div>

        <nav className={styles.columns} aria-label="Footer">
          <div>
            <h2>Explore</h2>
            {SECTIONS.map(({ id, label }) => (
              <Link key={id} to={`/#${id}`}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Get started</h2>
            <Link to="/request-demo">Request a demo</Link>
            <a href={APP_LOGIN_URL}>Login</a>
          </div>
          <div>
            <h2>Company</h2>
            <a href={PARENT_SITE_URL}>Al Hilal Projects</a>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </nav>
      </div>

      {legal}
    </footer>
  )
}
