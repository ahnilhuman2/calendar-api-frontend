export interface CalendarDay {
  date: number
  month: number
  year: number
  isCurrentMonth: boolean
  isToday: boolean
  dateKey: string
}

export function buildCalendarGrid(year: number, month: number): CalendarDay[][] {
  const today = new Date()
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth() + 1, today.getDate())

  const firstDay = new Date(year, month - 1, 1)
  const startDow = firstDay.getDay()

  const lastDay = new Date(year, month, 0)
  const daysInMonth = lastDay.getDate()

  const prevLastDay = new Date(year, month - 1, 0)
  const daysInPrevMonth = prevLastDay.getDate()

  const cells: CalendarDay[] = []

  // Previous month trailing days
  for (let i = startDow - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i
    const m = month === 1 ? 12 : month - 1
    const y = month === 1 ? year - 1 : year
    cells.push({
      date: d,
      month: m,
      year: y,
      isCurrentMonth: false,
      isToday: formatDateKey(y, m, d) === todayKey,
      dateKey: formatDateKey(y, m, d),
    })
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      date: d,
      month,
      year,
      isCurrentMonth: true,
      isToday: formatDateKey(year, month, d) === todayKey,
      dateKey: formatDateKey(year, month, d),
    })
  }

  // Next month leading days – fill to complete last row
  const remaining = 7 - (cells.length % 7)
  if (remaining < 7) {
    const nm = month === 12 ? 1 : month + 1
    const ny = month === 12 ? year + 1 : year
    for (let d = 1; d <= remaining; d++) {
      cells.push({
        date: d,
        month: nm,
        year: ny,
        isCurrentMonth: false,
        isToday: formatDateKey(ny, nm, d) === todayKey,
        dateKey: formatDateKey(ny, nm, d),
      })
    }
  }

  // Split into weeks
  const weeks: CalendarDay[][] = []
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7))
  }

  return weeks
}

export function formatDateKey(year: number, month: number, date: number): string {
  const m = String(month).padStart(2, '0')
  const d = String(date).padStart(2, '0')
  return `${year}-${m}-${d}`
}

export function getMonthLabel(year: number, month: number): string {
  const date = new Date(year, month - 1, 1)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
}

export function parseDateKey(isoString: string): string {
  return isoString.slice(0, 10)
}
