import { useEffect, useState, type FormEvent } from 'react'
import { SEND_FAILED, submitDemoRequest } from '@/api/demoRequest'

export const INTEREST_OPTIONS = [
  { id: 'asset_discovery', label: 'Asset discovery & inventory' },
  { id: 'vuln_scanning', label: 'Vulnerability scanning' },
  { id: 'container_scanning', label: 'Container image scanning' },
  { id: 'compliance_patch', label: 'Compliance & patch tracking' },
  { id: 'reports_dashboards', label: 'Reports & dashboards' },
] as const

export type InterestId = (typeof INTEREST_OPTIONS)[number]['id']

// Must match the backend's SubmitDemoRequestRequest.EnvironmentSize regex exactly, en dashes
// included — anything else fails validation server-side.
export const ENVIRONMENT_SIZE_OPTIONS = ['Under 100 devices', '100 – 500 devices', '500 – 2,000 devices', '2,000+ devices', 'Not sure yet'] as const

type FormState = {
  fullName: string
  workEmail: string
  company: string
  jobTitle: string
  phone: string
  environmentSize: string
  interests: InterestId[]
  preferredDate: string
  notes: string
  /** Honeypot — must stay empty. Never shown to real users. */
  website: string
}

const INITIAL_STATE: FormState = {
  fullName: '',
  workEmail: '',
  company: '',
  jobTitle: '',
  phone: '',
  environmentSize: '',
  interests: [],
  preferredDate: '',
  notes: '',
  website: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[0-9+()\-.\s]{7,20}$/
const STORAGE_KEY = 'demo-request'

// Local calendar day as YYYY-MM-DD (toISOString would shift it into UTC).
export function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// Answers survive a refresh. Storage can be unavailable (private mode, blocked), so never rely on it.
function savedForm(): FormState {
  try {
    const saved: FormState = { ...INITIAL_STATE, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') }
    // A day picked earlier may no longer be in the future.
    if (saved.preferredDate <= toISODate(new Date())) saved.preferredDate = ''
    return saved
  } catch {
    return INITIAL_STATE
  }
}

export type DemoFormStatus = 'idle' | 'submitting' | 'success'

export function useDemoForm() {
  const [form, setForm] = useState<FormState>(savedForm)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<DemoFormStatus>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    try {
      if (status === 'success') sessionStorage.removeItem(STORAGE_KEY)
      else sessionStorage.setItem(STORAGE_KEY, JSON.stringify(form))
    } catch {
      // storage unavailable: the form still works, it just won't survive a refresh
    }
  }, [form, status])

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function toggleInterest(id: InterestId) {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(id) ? prev.interests.filter((x) => x !== id) : [...prev.interests, id],
    }))
  }

  const email = form.workEmail.trim()
  const errors = {
    workEmail: !email ? 'Enter your work email.' : !EMAIL_PATTERN.test(email) ? 'Check the email address. It should look like name@company.com.' : null,
    fullName: form.fullName.trim() ? null : 'Enter your full name.',
    company: form.company.trim() ? null : 'Enter your company name.',
    phone: form.phone.trim() && !PHONE_PATTERN.test(form.phone) ? 'Use digits, spaces, +, (, ), - or . only.' : null,
  }

  async function send() {
    setSubmitError(null)
    setStatus('submitting')
    try {
      await submitDemoRequest({
        name: form.fullName.trim(),
        email,
        company: form.company.trim(),
        jobTitle: form.jobTitle.trim() || undefined,
        phone: form.phone.trim() || undefined,
        environmentSize: form.environmentSize || undefined,
        interests: INTEREST_OPTIONS.filter((opt) => form.interests.includes(opt.id)).map((opt) => opt.label),
        preferredDate: form.preferredDate || undefined,
        message: form.notes.trim() || undefined,
        website: form.website,
      })
      setStatus('success')
    } catch (err) {
      setStatus('idle')
      // A TypeError is a network failure; its browser message means nothing to a visitor.
      setSubmitError(err instanceof Error && !(err instanceof TypeError) ? err.message : SEND_FAILED)
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    const blocked = step === 1 ? errors.workEmail || errors.fullName || errors.company : step === 2 ? errors.phone : null
    if (blocked) {
      setAttempted(true)
      return
    }
    setAttempted(false)
    if (step === 1) setStep(2)
    else if (step === 2) setStep(3)
    else void send()
  }

  function goBack() {
    setAttempted(false)
    setSubmitError(null)
    setStep(step === 3 ? 2 : 1)
  }

  return { form, set, toggleInterest, errors, attempted, status, submitError, step, submit, goBack }
}
