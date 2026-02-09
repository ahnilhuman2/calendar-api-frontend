export interface CalendarEvent {
  id: string
  title: string
  description: string
  start: string
  end: string
}

export interface CreateEventRequest {
  title: string
  description: string
  start: string
  end: string
}

export interface UpdateEventRequest {
  title: string
  description: string
  start: string
  end: string
}
