import { apiClient } from '@/shared/api/client'
import type {
  CalendarEvent,
  CreateEventRequest,
  UpdateEventRequest,
} from '@/features/calendar/types'

export const eventsApi = {
  getMonthlyEvents(year: number, month: number) {
    return apiClient.get<CalendarEvent[]>('/events', {
      params: { year, month },
    })
  },

  createEvent(data: CreateEventRequest) {
    return apiClient.post<CalendarEvent>('/events', data)
  },

  updateEvent(id: string, data: UpdateEventRequest) {
    return apiClient.put<CalendarEvent>(`/events/${id}`, data)
  },

  deleteEvent(id: string) {
    return apiClient.delete<void>(`/events/${id}`)
  },
}
