import { useEffect, useRef, type InputHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '@/siteConfig'
import { DatePicker } from './DatePicker'
import { ENVIRONMENT_SIZE_OPTIONS, INTEREST_OPTIONS, useDemoForm } from './useDemoForm'
import styles from './RequestDemo.module.css'

const AGENDA = [
  'How the devices on your network are discovered and approved',
  'How vulnerabilities are scanned and ranked by asset criticality',
  'Your license compliance findings and the PDF report',
]

const STEP_TITLES = { 1: 'Where should we reach you?', 2: 'Tailor your demo', 3: 'Pick a day' }

const LONG_DATE = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export function RequestDemo() {
  const { form, set, toggleInterest, errors, attempted, status, submitError, step, submit, goBack } = useDemoForm()
  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(`${step}${status === 'success'}`)

  // Move focus to the new heading when the step changes, not on first load.
  useEffect(() => {
    const view = `${step}${status === 'success'}`
    if (shown.current !== view) heading.current?.focus()
    shown.current = view
  }, [step, status])

  const error = (key: keyof typeof errors) => (attempted ? errors[key] : null)

  return (
    <main className={styles.page}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Request a 30-minute demo</h1>
          <p className={styles.lede}>A walkthrough of AHP IT Navigator, tailored to your environment.</p>
          <h2 className={styles.agendaTitle}>What you will see</h2>
          <ol className={styles.agenda}>
            {AGENDA.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className={styles.reply}>
            We reply within one business day. Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>Email our team</a>
          </p>
        </div>

        <div className={styles.card}>
          {status === 'success' ? (
            <div className={styles.success}>
              <span className={styles.successMark} aria-hidden="true">
                ✓
              </span>
              <h2 ref={heading} tabIndex={-1} className={styles.stepTitle}>
                Request received
              </h2>
              <p className={styles.muted}>
                Thanks, {form.fullName.trim().split(' ')[0] || 'there'}. We'll email {form.workEmail.trim()} within one business day to agree a
                time.
              </p>
              <Link to="/#how-it-works" className={styles.linkButton}>
                See how it works
              </Link>
            </div>
          ) : (
            <form className={styles.form} onSubmit={submit} noValidate>
              <p className={styles.progressLabel}>
                Step {step} of 3{step === 1 ? '' : ' · Everything here is optional'}
              </p>
              <span className={styles.progressTrack} aria-hidden="true">
                <span className={styles.progressFill} style={{ transform: `scaleX(${step / 3})` }} />
              </span>
              <h2 ref={heading} tabIndex={-1} className={styles.stepTitle}>
                {STEP_TITLES[step]}
              </h2>

              <div key={step} className={styles.body}>
                {step === 1 ? (
                  <>
                    <Field label="Work email" name="email" type="email" autoComplete="email" required value={form.workEmail} onValue={(v) => set('workEmail', v)} error={error('workEmail')} />
                    <Field label="Full name" name="name" autoComplete="name" required value={form.fullName} onValue={(v) => set('fullName', v)} error={error('fullName')} />
                    <Field label="Company" name="organization" autoComplete="organization" required value={form.company} onValue={(v) => set('company', v)} error={error('company')} />
                  </>
                ) : step === 2 ? (
                  <>
                    <fieldset className={styles.group}>
                      <legend>How big is your environment?</legend>
                      <div className={styles.chips}>
                        {ENVIRONMENT_SIZE_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={styles.chip}
                            aria-pressed={form.environmentSize === opt}
                            onClick={() => set('environmentSize', form.environmentSize === opt ? '' : opt)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset className={styles.group}>
                      <legend>What would you like to see?</legend>
                      <div className={styles.chips}>
                        {INTEREST_OPTIONS.map((opt) => (
                          <label key={opt.id} className={styles.check}>
                            <input type="checkbox" checked={form.interests.includes(opt.id)} onChange={() => toggleInterest(opt.id)} />
                            {opt.label}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <div className={styles.pair}>
                      <Field label="Job title" name="organization-title" autoComplete="organization-title" value={form.jobTitle} onValue={(v) => set('jobTitle', v)} />
                      <Field label="Phone" name="tel" type="tel" autoComplete="tel" value={form.phone} onValue={(v) => set('phone', v)} error={error('phone')} />
                    </div>
                  </>
                ) : (
                  <div className={styles.schedule}>
                    <fieldset className={styles.group}>
                      <legend>Preferred day</legend>
                      <DatePicker value={form.preferredDate} onChange={(iso) => set('preferredDate', iso)} />
                    </fieldset>
                    <div className={styles.notes}>
                      <p className={styles.chosen} aria-live="polite">
                        {form.preferredDate ? LONG_DATE.format(new Date(form.preferredDate)) : 'No day chosen yet. We can agree one by email.'}
                      </p>
                      <label className={styles.field}>
                        <span>Anything we should know?</span>
                        <textarea
                          name="message"
                          rows={4}
                          value={form.notes}
                          onChange={(e) => set('notes', e.target.value)}
                          placeholder="Your IT setup, current tools, what you want to fix"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* Honeypot — invisible to real visitors; a bot that fills every field trips it. */}
                <input
                  type="text"
                  value={form.website}
                  onChange={(e) => set('website', e.target.value)}
                  className={styles.honeypot}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
              </div>

              {submitError ? (
                <p className={styles.submitError} role="alert">
                  {submitError} <a href={`mailto:${CONTACT_EMAIL}`}>Email our team</a>
                </p>
              ) : null}

              <div className={styles.buttons}>
                {step > 1 ? (
                  <button type="button" className={styles.backButton} onClick={goBack}>
                    Back
                  </button>
                ) : null}
                <button key={step} type="submit" className={styles.submitButton} disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending your request…' : step < 3 ? 'Continue' : 'Request my demo'}
                </button>
              </div>
              <p className={styles.fineprint}>
                We only use your details to arrange the demo.{' '}
                <a href="/privacy" target="_blank">
                  Privacy Policy (opens in a new tab)
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}

function Field({
  label,
  error,
  onValue,
  ...input
}: { label: string; error?: string | null; onValue: (value: string) => void } & InputHTMLAttributes<HTMLInputElement>) {
  const errorId = `${input.name}-error`
  return (
    <label className={styles.field}>
      <span>
        {label}
        {input.required ? null : ' (optional)'}
      </span>
      <input {...input} onChange={(e) => onValue(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      {error ? (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      ) : null}
    </label>
  )
}
