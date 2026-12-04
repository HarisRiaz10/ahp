import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '@/siteConfig'
import { DashboardPreview } from './DashboardPreview'
import { Faq } from './Faq'
import { HowItWorks } from './HowItWorks'
import { Icon } from './Icon'
import { AVAILABLE, DEMO_POINTS, FACTS, ROADMAP, SECURITY } from './content'
import styles from './Home.module.css'

export function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className={styles.eyebrow}>Unified IT asset, cybersecurity &amp; compliance management platform</p>
            <h1 className={styles.headline}>
              <span>Know every device.</span> <span>Fix the risks that matter.</span>
            </h1>
            <p className={styles.lede}>
              AHP IT Navigator helps organizations of every kind find the servers and devices on their network, scan them for
              vulnerabilities, keep software licenses in order and report it all for audit.
            </p>
            <div className={styles.actions}>
              <Link to="/request-demo" className={styles.primaryButton}>
                Request a 30-minute demo
              </Link>
              <Link to="/#how-it-works" className={styles.secondaryButton}>
                See how it works
              </Link>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className={styles.facts} aria-label="Key facts">
        <ul className={`container ${styles.factGrid}`}>
          {FACTS.map((fact) => (
            <li key={fact.title}>
              <span className={styles.factIcon}>
                <Icon path={fact.icon} />
              </span>
              <strong>{fact.title}</strong>
              <span>{fact.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} id="modules">
        <div className="container">
          <h2 className={styles.sectionTitle}>What your IT team can do today</h2>
          <div className={styles.availableGrid}>
            {AVAILABLE.map((module) => (
              <article key={module.title} className={styles.moduleCard}>
                <span className={styles.tagLive}>Available now</span>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <Link to="/request-demo" className={styles.textLink}>
                  {module.cta} →
                </Link>
                <img
                  src={module.image.src}
                  width={module.image.width}
                  height={module.image.height}
                  alt={module.image.alt}
                  loading="lazy"
                />
              </article>
            ))}
          </div>

          <h2 className={styles.roadmapTitle}>Next on the same platform</h2>
          <p className={styles.intro}>These five modules are not available yet. Mention the one you need in your demo request.</p>
          <ul className={styles.roadmapGrid}>
            {ROADMAP.map((module) => (
              <li key={module.title}>
                <span className={styles.tagSoon}>Coming soon</span>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />

      <section className={`${styles.section} ${styles.dark}`} id="security">
        <div className="container">
          <h2 className={styles.sectionTitle}>Built for a network you have to protect</h2>
          <ul className={styles.securityGrid}>
            {SECURITY.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq />

      <section className={styles.section}>
        <div className="container">
          <div className={styles.ctaPanel}>
            <p className={styles.ctaEyebrow}>30-minute demo</p>
            <h2 className={styles.ctaTitle}>See it on your own network</h2>
            <p className={styles.ctaText}>A walkthrough built around your environment and the risks you care about.</p>
            <ol className={styles.ctaPoints}>
              {DEMO_POINTS.map((point, i) => (
                <li key={point.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <strong>{point.title}</strong>
                    <p>{point.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.ctaActions}>
              <Link to="/request-demo" className={styles.ctaButton}>
                Request a demo
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.ctaGhost}>
                Email our team
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
