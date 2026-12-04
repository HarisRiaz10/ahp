import { FAQ } from './content'
import { Icon } from './Icon'
import home from './Home.module.css'
import styles from './Faq.module.css'

// Two independent columns, so opening an answer never leaves a gap in the other column.
const COLUMNS = [FAQ.slice(0, 4), FAQ.slice(4)]

export function Faq() {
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
              {items.map((item) => (
                // A shared name makes the browser keep one answer open at a time.
                <details key={item.q} className={styles.item} name="faq">
                  <summary>
                    <span className={styles.icon}>
                      <Icon path={item.icon} />
                    </span>
                    {item.q}
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
