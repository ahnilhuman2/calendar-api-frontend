import { useMemo } from 'react'
import { useCalendarNavigation } from '@/features/calendar/hooks/useCalendarNavigation'
import { useMonthlyEvents } from '@/features/calendar/hooks/useMonthlyEvents'
import { buildCalendarGrid, getMonthLabel } from '@/shared/utils/date'
import type { CalendarDay } from '@/shared/utils/date'
import type { CalendarEvent } from '@/features/calendar/types'
import styles from './MonthlyCalendarView.module.css'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MAX_VISIBLE_TAGS = 2

interface MonthlyCalendarViewProps {
  onDateClick?: (dateKey: string) => void
  onEventClick?: (event: CalendarEvent) => void
}

export function MonthlyCalendarView({
  onDateClick,
  onEventClick,
}: MonthlyCalendarViewProps) {
  const { year, month, goToPrevMonth, goToNextMonth } = useCalendarNavigation()
  const { events, eventsByDate, isLoading, isError } = useMonthlyEvents(year, month)

  const weeks = useMemo(() => buildCalendarGrid(year, month), [year, month])

  return (
    <div>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.monthLabel}>
          {getMonthLabel(year, month)}
        </div>
        <div className={styles.navButtons}>
          <button
            className={styles.navButton}
            onClick={goToPrevMonth}
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            className={styles.navButton}
            onClick={goToNextMonth}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className={styles.weekdays}>
        {WEEKDAYS.map((day) => (
          <span key={day} className={styles.weekdayLabel}>
            {day}
          </span>
        ))}
      </div>

      {/* Status */}
      {isLoading && (
        <div className={styles.statusContainer}>Loading...</div>
      )}
      {isError && (
        <div className={`${styles.statusContainer} ${styles.errorText}`}>
          Failed to load events.
        </div>
      )}

      {/* Calendar Grid */}
      <div className={styles.grid}>
        {weeks.flat().map((day) => (
          <DayCell
            key={day.dateKey}
            day={day}
            events={eventsByDate.get(day.dateKey) ?? []}
            onDateClick={onDateClick}
            onEventClick={onEventClick}
          />
        ))}
      </div>

      {/* Empty State */}
      {!isLoading && !isError && events.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📅</div>
          <p className={styles.emptyTitle}>No events this month</p>
          <p className={styles.emptyDescription}>
            Tap a date or press + to create one.
          </p>
        </div>
      )}
    </div>
  )
}

function DayCell({
  day,
  events,
  onDateClick,
  onEventClick,
}: {
  day: CalendarDay
  events: CalendarEvent[]
  onDateClick?: (dateKey: string) => void
  onEventClick?: (event: CalendarEvent) => void
}) {
  const cellClassName = [
    styles.cell,
    !day.isCurrentMonth ? styles.otherMonth : '',
  ]
    .filter(Boolean)
    .join(' ')

  const visibleEvents = events.slice(0, MAX_VISIBLE_TAGS)
  const remaining = events.length - MAX_VISIBLE_TAGS

  return (
    <div className={cellClassName} onClick={() => onDateClick?.(day.dateKey)}>
      <div className={styles.dateNumber}>
        {day.isToday ? (
          <span className={styles.todayBadge}>{day.date}</span>
        ) : (
          day.date
        )}
      </div>
      {visibleEvents.length > 0 && (
        <div className={styles.eventList}>
          {visibleEvents.map((event) => (
            <div
              key={event.id}
              className={styles.eventTag}
              onClick={(e) => {
                e.stopPropagation()
                onEventClick?.(event)
              }}
            >
              {event.title}
            </div>
          ))}
          {remaining > 0 && (
            <div className={styles.eventTag} style={{ opacity: 0.6 }}>
              +{remaining} more
            </div>
          )}
        </div>
      )}
    </div>
  )
}
