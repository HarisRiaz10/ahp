import { useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { toISODate } from './useDemoForm'
import styles from './DatePicker.module.css'

function fromISODate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function DatePicker({ value, onChange }: { value: string; onChange: (iso: string) => void }) {
  const [today] = useState(() => new Date())
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
  const selected = value ? fromISODate(value) : undefined

  return (
    <div className={styles.wrap}>
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={(day) => onChange(day ? toISODate(day) : '')}
        defaultMonth={selected ?? tomorrow}
        startMonth={tomorrow}
        endMonth={new Date(today.getFullYear() + 1, today.getMonth(), 1)}
        disabled={{ before: tomorrow }}
        weekStartsOn={1}
        showOutsideDays
        fixedWeeks
      />
    </div>
  )
}
