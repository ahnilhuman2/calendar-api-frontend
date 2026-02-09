import { useState, useCallback } from 'react'
import { MonthlyCalendarView } from '@/features/calendar/components/MonthlyCalendarView'
import { EventFormModal } from '@/features/calendar/components/EventFormModal'
import type { CalendarEvent } from '@/features/calendar/types'
import styles from './CalendarPage.module.css'

export function CalendarPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)
  const [defaultDate, setDefaultDate] = useState<string | undefined>()

  const openCreateModal = useCallback((dateKey?: string) => {
    setEditingEvent(null)
    setDefaultDate(dateKey)
    setModalOpen(true)
  }, [])

  const openEditModal = useCallback((event: CalendarEvent) => {
    setEditingEvent(event)
    setDefaultDate(undefined)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setEditingEvent(null)
    setDefaultDate(undefined)
  }, [])

  return (
    <div className={styles.container}>
      <MonthlyCalendarView
        onDateClick={openCreateModal}
        onEventClick={openEditModal}
      />

      {/* FAB */}
      <button
        className={styles.fab}
        onClick={() => openCreateModal()}
        aria-label="Create event"
      >
        +
      </button>

      {/* Modal */}
      <EventFormModal
        open={modalOpen}
        onClose={closeModal}
        event={editingEvent}
        defaultDate={defaultDate}
      />
    </div>
  )
}
