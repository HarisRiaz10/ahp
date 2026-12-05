import { useState } from 'react'
import { FAQ } from './content'
import { Icon } from './Icon'
import home from './Home.module.css'
import styles from './Faq.module.css'

// Two independent columns, so opening an answer never leaves a gap in the other column.
const COLUMNS = [FAQ.slice(0, 4), FAQ.slice(4)]

export function Faq() {
  const [open, setOpen] = useState('')

  return (
    <section className={`${home.section} ${styles.section}`} id="faq">
      <div className="container">
        <div className={styles.head}>
          <p className={home.eyebrow}>FAQs</p>
          <h2 className={`${home.sectionTitle} ${styles.title}`}>Frequently asked questions</h2>
          <p className={styles.lede}>Installation, security, reports and pricing, answered for IT teams.</p>
        </div>

        <div className={styles.columns}>
          {COLUMNS.map((items) => (
            <div key={items[0].q} className={styles.column}>
              {items.map((item) => {
                const expanded = open === item.q
                const id = `faq-${FAQ.indexOf(item)}`
                return (
                  <div key={item.q} className={expanded ? `${styles.item} ${styles.open}` : styles.item}>
                    <h3>
                      <button type="button" id={`${id}-question`} aria-expanded={expanded} aria-controls={id} onClick={() => setOpen(expanded ? '' : item.q)}>
                        <span className={styles.icon}>
                          <Icon path={item.icon} />
                        </span>
                        {item.q}
                      </button>
                    </h3>
                    <div id={id} className={styles.panel} role="region" aria-labelledby={`${id}-question`}>
                      <div>
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
