import { Fragment, useEffect, useRef, useState } from 'react'
import { FLOW, FLOW_LINKS, HOW_IT_WORKS } from './content'
import { Icon } from './Icon'
import home from './Home.module.css'
import styles from './HowItWorks.module.css'

// A walkthrough of the six steps: the diagram shows which parts are involved and which way data moves.
// The active card's progress bar is the timer, so pausing the CSS animation also pauses the walkthrough.
export function HowItWorks() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const section = useRef<HTMLElement>(null)
  const step = HOW_IT_WORKS[active]
  const lit: readonly string[] = step.lights

  // Do not run through the steps while nobody can see them.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.15 })
    if (section.current) observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} className={`${home.section} ${home.sunken} ${paused || !onScreen ? styles.still : ''}`} id="how-it-works">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className={home.eyebrow}>How it works</p>
            <h2 className={`${home.sectionTitle} ${styles.title}`}>From network discovery to audit report</h2>
            <p className={styles.lede}>A collector and a scanner node sit inside your network. Your IT team works from one dashboard.</p>
          </div>
          <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}>
            <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
            {paused ? 'Play walkthrough' : 'Pause walkthrough'}
          </button>
        </div>

        <div className={styles.stage}>
          <p className={styles.caption}>
            <span>
              Step {active + 1} of {HOW_IT_WORKS.length}
            </span>
            <strong>{step.title}</strong>
            {step.description}
          </p>

          <div className={styles.flow}>
            {FLOW.map((node, i) => {
              const involved = node.items.some((item) => lit.includes(item))
              const live = i > 0 && step.link === i - 1
              return (
                <Fragment key={node.title}>
                  {i > 0 ? (
                    <div className={`${styles.connector} ${live ? styles.live : ''} ${live && step.reverse ? styles.reverse : ''}`}>
                      <span className={styles.linkLabel}>{live && step.reverse ? 'Your approval' : FLOW_LINKS[i - 1]}</span>
                      <span className={styles.line} aria-hidden="true">
                        {live ? [0, 1, 2].map((n) => <i key={n} style={{ animationDelay: `${n * 0.5}s` }} />) : null}
                      </span>
                    </div>
                  ) : null}
                  <div className={`${styles.node} ${i === 1 ? styles.core : ''} ${involved ? styles.involved : ''}`}>
                    <span className={styles.nodeIcon}>
                      <Icon path={node.icon} />
                    </span>
                    <h3>{node.title}</h3>
                    <p>{node.note}</p>
                    <ul>
                      {node.items.map((item) => (
                        <li key={item} className={lit.includes(item) ? styles.lit : undefined}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Fragment>
              )
            })}
          </div>
        </div>

        <ol className={styles.steps}>
          {HOW_IT_WORKS.map((item, i) => (
            <li key={item.title} className={i === active ? `${styles.step} ${styles.current}` : styles.step}>
              {i === active ? (
                <span className={styles.progress} aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % HOW_IT_WORKS.length)} />
              ) : null}
              <div className={styles.stepHead}>
                <span className={styles.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>
                  <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => setActive(i)}>
                    {item.title}
                  </button>
                </h3>
              </div>
              <p>{item.description}</p>
              <ul className={styles.tags}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
