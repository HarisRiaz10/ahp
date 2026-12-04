import { Link } from 'react-router-dom'
import { Icon } from '@/pages/Home/Icon'
import { CONTACT_EMAIL } from '@/siteConfig'
import styles from './Info.module.css'

export function NotFound() {
  return (
    <main className={`container ${styles.page}`}>
      <h1 className={styles.title}>Page not found</h1>
      <p>The page you were looking for doesn’t exist or has moved. Check the address or start from the home page.</p>
      <p>
        <Link to="/">Go to the AHP IT Navigator home page</Link>
      </p>
    </main>
  )
}

const REQUIRED = ['Name', 'Work email', 'Company']
const OPTIONAL = ['Job title', 'Phone number', 'Environment size', 'Areas of interest', 'Preferred date', 'Message']

export function Privacy() {
  return (
    <main className={styles.privacy}>
      <header className={styles.hero}>
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>This page covers the AHP IT Navigator website, run by Al Hilal Projects.</p>
          <span>Last updated 4 December 2026</span>
        </div>
      </header>

      <div className={`container ${styles.cards}`}>
        <section className={`${styles.card} ${styles.wide}`}>
          <Heading icon="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6">What we collect</Heading>
          <p>We collect these details only when you request a demo.</p>
          <div className={styles.lists}>
            <DetailList title="Always" items={REQUIRED} />
            <DetailList title="Only if you choose to give them" items={OPTIONAL} />
          </div>
        </section>

        <section className={styles.card}>
          <Heading icon="M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6">How we use it</Heading>
          <p>We only use your details to arrange the demo.</p>
          <p>While you fill in the form, your answers are kept in your browser tab until you send them or close it.</p>
        </section>

        <section className={styles.card}>
          <Heading icon="M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18">
            Services this website relies on
          </Heading>
          <p>The site is delivered through Cloudflare and loads fonts from Google Fonts.</p>
          <p>Both receive standard technical information from your browser, such as your IP address.</p>
        </section>

        <section className={`${styles.card} ${styles.wide} ${styles.choices}`}>
          <div>
            <h2>Your choices</h2>
            <p>To see, correct or delete the details you sent us, get in touch with us.</p>
          </div>
          <a href={`mailto:${CONTACT_EMAIL}`}>Email our team</a>
        </section>
      </div>
    </main>
  )
}

function Heading({ icon, children }: { icon: string; children: string }) {
  return (
    <div className={styles.heading}>
      <span>
        <Icon path={icon} />
      </span>
      <h2>{children}</h2>
    </div>
  )
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
