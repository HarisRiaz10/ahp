import type { CSSProperties } from 'react'
import styles from './DashboardPreview.module.css'

// The product's Overview screen redrawn in HTML and SVG, so it is sharp at any size and its charts can move.
// All figures are made-up sample data. Base styles show the finished chart; animations start from zero.

const NAV = ['Overview', 'Assets', 'Locations', 'Verified Domains', 'Container images', 'Scans', 'Vulnerabilities', 'Reports', 'Software catalog', 'Compliance metrics', 'Scanner nodes', 'Licensing', 'Collectors', 'Team']

const KPIS = [
  { label: 'Total assets', value: 214, delta: '↑ 6', up: styles.good, note: 'new in last 7 days' },
  { label: 'Pending approvals', value: 5, delta: '↑ 2', up: styles.bad, note: 'new in last 24h' },
  { label: 'Active collectors', value: 3, note: 'of 3 registered', live: true },
  { label: 'Open license findings', value: 3, note: 'needing attention' },
]

const FINDINGS = [
  { label: 'Expired', value: 1, color: '#d03b3b' },
  { label: 'Over-deployed', value: 1, color: '#ec835a' },
  { label: 'Under-utilized', value: 1, color: '#fab219' },
]

const CRITICALITY = [
  { label: 'Critical', value: 23, color: '#d03b3b' },
  { label: 'High', value: 32, color: '#ec835a' },
  { label: 'Medium', value: 70, color: '#fab219' },
  { label: 'Low', value: 61, color: '#2a78d6' },
  { label: 'Info', value: 28, color: '#6b7684' },
]

const DEVICES = [
  { label: 'Workstation', value: 112, color: '#2a78d6' },
  { label: 'Server', value: 46, color: '#eb6834' },
  { label: 'Network Device', value: 24, color: '#1baf7a' },
  { label: 'Printer', value: 18, color: '#eda100' },
  { label: 'Router', value: 8, color: '#008300' },
  { label: 'Firewall', value: 6, color: '#e87ba4' },
]
const DEVICE_TOTAL = DEVICES.reduce((sum, d) => sum + d.value, 0)

// Asset growth chart, in SVG units: x 34–474, y 164 (0 assets) to 10 (220 assets).
const POINTS = Array.from({ length: 30 }, (_, i) => `${(34 + (i * 440) / 29).toFixed(1)},${(164 - (Math.round(168 + i * 1.6) * 154) / 220).toFixed(1)}`)
const LINE = `M${POINTS.join('L')}`
const LAST_Y = Number(POINTS[29].split(',')[1])

const vars = (values: Record<string, string | number>) => values as CSSProperties

export function DashboardPreview() {
  return (
    <div
      className={styles.dash}
      role="img"
      aria-label="AHP IT Navigator dashboard with sample data: 214 assets, 5 pending approvals, 3 active collectors, 3 open license findings and 83% license compliance, with charts for asset growth, criticality and device type."
    >
      <div className={styles.frame}>
        <div className={styles.side}>
          <div className={styles.brand}>
            <img src="/icon-192.png" alt="" width="192" height="192" />
            AHP IT Navigator
          </div>
          {NAV.map((item, i) => (
            <span key={item} className={i === 0 ? styles.navActive : styles.navItem}>
              {item}
            </span>
          ))}
          <div className={styles.user}>
            <b>A</b> admin@example.com
          </div>
        </div>

        <div className={styles.main}>
          <p className={styles.heading}>Overview</p>
          <p className={styles.sub}>Tenant-wide asset, discovery, license, and security posture</p>

          <div className={styles.kpis}>
            {KPIS.map((kpi, i) => (
              <div key={kpi.label} className={`${styles.card} ${styles.kpi}`} style={vars({ '--d': `${i * 0.12}s` })}>
                <span className={styles.kpiLabel}>{kpi.label}</span>
                <span className={styles.count} style={vars({ '--to': kpi.value })} />
                <span className={styles.note}>
                  {kpi.live ? <i className={styles.liveDot} /> : null}
                  {kpi.delta ? <b className={kpi.up}>{kpi.delta} </b> : null}
                  {kpi.note}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.rowWide}>
            <div className={styles.card}>
              <p className={styles.cardTitle}>Asset growth</p>
              <p className={styles.note}>Last 30 days</p>
              <svg className={styles.chart} viewBox="0 0 490 184">
                <defs>
                  <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1b799d" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#1b799d" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0, 55, 110, 165, 220].map((tick) => (
                  <g key={tick}>
                    <line x1="34" x2="474" y1={164 - (tick * 154) / 220} y2={164 - (tick * 154) / 220} />
                    <text x="26" y={167 - (tick * 154) / 220} textAnchor="end">
                      {tick}
                    </text>
                  </g>
                ))}
                {['Nov 6', 'Nov 13', 'Nov 20', 'Nov 27', 'Dec 4'].map((day, i) => (
                  <text key={day} x={44 + i * 105} y="180" textAnchor="middle">
                    {day}
                  </text>
                ))}
                <g className={styles.draw}>
                  <path d={`${LINE}L474,164L34,164Z`} fill="url(#growthFill)" />
                  <path d={LINE} fill="none" stroke="#1b799d" strokeWidth="2.4" strokeLinejoin="round" />
                </g>
                <g className={styles.endPoint}>
                  <circle className={styles.ring} cx="474" cy={LAST_Y} r="4" />
                  <circle cx="474" cy={LAST_Y} r="4" fill="#1b799d" />
                </g>
              </svg>
            </div>
            <div className={styles.card}>
              <p className={styles.cardTitle}>License compliance findings</p>
              <p className={styles.note}>Open findings, tenant-wide</p>
              <Bars items={FINDINGS} max={4} />
            </div>
          </div>

          <div className={styles.rowThree}>
            <div className={styles.card}>
              <p className={styles.cardTitle}>Assets by criticality</p>
              <p className={styles.note}>CMDB inventory</p>
              <Bars items={CRITICALITY} max={80} />
            </div>
            <div className={styles.card}>
              <p className={styles.cardTitle}>License compliance</p>
              <p className={styles.note}>Purchased seats vs. open findings</p>
              <div className={styles.ringBox}>
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" stroke="#ececee" />
                  <circle className={styles.sweep} cx="50" cy="50" r="42" stroke="#0ca30c" strokeLinecap="round" pathLength="100" style={vars({ '--len': 83 })} />
                </svg>
                <span className={styles.percent} style={vars({ '--to': 83 })} />
              </div>
              <p className={styles.centerNote}>15 / 18 controls passing</p>
            </div>
            <div className={styles.card}>
              <p className={styles.cardTitle}>Assets by device type</p>
              <p className={styles.note}>Approved CMDB assets</p>
              <div className={styles.donutRow}>
                <svg viewBox="0 0 100 100">
                  {DEVICES.map((d, i) => {
                    const start = (DEVICES.slice(0, i).reduce((sum, x) => sum + x.value, 0) / DEVICE_TOTAL) * 100
                    return (
                      <circle
                        key={d.label}
                        className={styles.sweep}
                        cx="50"
                        cy="50"
                        r="40"
                        stroke={d.color}
                        pathLength="100"
                        strokeDashoffset={-start}
                        style={vars({ '--len': (d.value / DEVICE_TOTAL) * 100 - 0.8, '--d': `${i * 0.15}s` })}
                      />
                    )
                  })}
                </svg>
                <div className={styles.legend}>
                  {DEVICES.map((d) => (
                    <span key={d.label}>
                      <i style={{ background: d.color }} />
                      {d.label}
                      <b>{d.value}</b>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Bars({ items, max }: { items: { label: string; value: number; color: string }[]; max: number }) {
  return (
    <div className={styles.bars}>
      {items.map((item, i) => (
        <div key={item.label} className={styles.barRow}>
          <span>{item.label}</span>
          <span className={styles.track}>
            <span className={styles.bar} style={{ width: `${(item.value / max) * 100}%`, background: item.color, ...vars({ '--d': `${i * 0.15}s` }) }} />
          </span>
          <b>{item.value}</b>
        </div>
      ))}
    </div>
  )
}
