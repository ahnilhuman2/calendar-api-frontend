import { useState, useEffect, useRef, type FormEvent } from 'react'
import { Modal } from '@/shared/ui'
import { useEventMutations } from '@/features/calendar/hooks/useEventMutations'
import type { CalendarEvent } from '@/features/calendar/types'
import styles from './EventFormModal.module.css'

interface EventFormModalProps {
  open: boolean
  onClose: () => void
  event?: CalendarEvent | null
  defaultDate?: string
}

function toDatetimeLocalValue(iso: string): string {
  return iso.slice(0, 16)
}

function toISOString(datetimeLocal: string): string {
  return datetimeLocal.length === 16 ? `${datetimeLocal}:00` : datetimeLocal
}

function getDefaultStart(dateKey?: string): string {
  if (dateKey) {
    return `${dateKey}T10:00`
  }
  const now = new Date()
  now.setMinutes(0, 0, 0)
  now.setHours(now.getHours() + 1)
  return toDatetimeLocalValue(now.toISOString().slice(0, 19))
}

function getDefaultEnd(startValue: string): string {
  const date = new Date(startValue)
  date.setHours(date.getHours() + 1)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d}T${hh}:${mm}`
}

export function EventFormModal({
  open,
  onClose,
  event,
  defaultDate,
}: EventFormModalProps) {
  const isEdit = !!event
  const titleRef = useRef<HTMLInputElement>(null)

  const { createEvent, updateEvent, deleteEvent } = useEventMutations()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return

    if (event) {
      setTitle(event.title)
      setDescription(event.description)
      setStart(toDatetimeLocalValue(event.start))
      setEnd(toDatetimeLocalValue(event.end))
    } else {
      const defaultStart = getDefaultStart(defaultDate)
      setTitle('')
      setDescription('')
      setStart(defaultStart)
      setEnd(getDefaultEnd(defaultStart))
    }
    setError(null)

    requestAnimationFrame(() => titleRef.current?.focus())
  }, [open, event, defaultDate])

  const isPending =
    createEvent.isPending || updateEvent.isPending || deleteEvent.isPending

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault()

    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    if (!start || !end) {
      setError('Start and end times are required.')
      return
    }
    if (start >= end) {
      setError('End time must be after start time.')
      return
    }

    setError(null)
    const payload = {
      title: title.trim(),
      description: description.trim(),
      start: toISOString(start),
      end: toISOString(end),
    }

    try {
      if (isEdit) {
        await updateEvent.mutateAsync({ id: event.id, data: payload })
      } else {
        await createEvent.mutateAsync(payload)
      }
      onClose()
    } catch {
      setError('Failed to save event. Please try again.')
    }
  }

  const handleDelete = async () => {
    if (!event) return
    try {
      await deleteEvent.mutateAsync(event.id)
      onClose()
    } catch {
      setError('Failed to delete event. Please try again.')
    }
  }

  const headerContent = (
    <div className={styles.headerRow}>
      <button
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close"
      >
        ✕
      </button>
      <span className={styles.headerTitle}>
        {isEdit ? 'Edit Event' : 'New Event'}
      </span>
      <button
        className={styles.headerAction}
        onClick={() => handleSubmit()}
        disabled={isPending}
      >
        {isEdit ? 'Save' : 'Create'}
      </button>
    </div>
  )

  const footerContent = (
    <>
      {isEdit && (
        <button
          className={styles.deleteButton}
          onClick={handleDelete}
          disabled={isPending}
        >
          Delete
        </button>
      )}
      <button
        className={styles.cancelButton}
        onClick={onClose}
        disabled={isPending}
      >
        Cancel
      </button>
      <button
        className={styles.submitButton}
        onClick={() => handleSubmit()}
        disabled={isPending}
      >
        {isPending
          ? 'Saving...'
          : isEdit
            ? 'Save Changes'
            : 'Add Event'}
      </button>
    </>
  )

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="bottom-sheet"
      header={headerContent}
      footer={footerContent}
      bodyNoPadding
    >
      <form className={styles.formBody} onSubmit={handleSubmit}>
        {/* Title */}
        <input
          ref={titleRef}
          className={styles.titleInput}
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Date & Time */}
        <div className={styles.datetimeSection}>
          <div className={styles.datetimeRow}>
            <div className={styles.datetimeLabel}>
              <span className={styles.datetimeIcon}>📅</span>
              Starts
            </div>
            <input
              className={styles.datetimeInput}
              type="datetime-local"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>
          <div className={styles.datetimeRow}>
            <div className={styles.datetimeLabel}>
              <span className={styles.datetimeIcon}>🕐</span>
              Ends
            </div>
            <input
              className={styles.datetimeInput}
              type="datetime-local"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
        </div>

        {/* Description */}
        <div className={styles.descriptionSection}>
          <div className={styles.descriptionLabel}>
            <span>📝</span>
            Notes
          </div>
          <textarea
            className={styles.descriptionInput}
            placeholder="Add a description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        {/* Error */}
        {error && <div className={styles.errorMessage}>{error}</div>}
      </form>
    </Modal>
  )
}
