import { useMutation, useQueryClient } from '@tanstack/react-query'
import { eventsApi } from '@/features/calendar/api/eventsApi'
import type { CreateEventRequest, UpdateEventRequest } from '@/features/calendar/types'

export function useEventMutations() {
  const queryClient = useQueryClient()

  const invalidateEvents = () => {
    queryClient.invalidateQueries({ queryKey: ['events'] })
  }

  const createEvent = useMutation({
    mutationFn: (data: CreateEventRequest) =>
      eventsApi.createEvent(data).then((res) => res.data),
    onSuccess: invalidateEvents,
  })

  const updateEvent = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateEventRequest }) =>
      eventsApi.updateEvent(id, data).then((res) => res.data),
    onSuccess: invalidateEvents,
  })

  const deleteEvent = useMutation({
    mutationFn: (id: string) => eventsApi.deleteEvent(id),
    onSuccess: invalidateEvents,
  })

  return { createEvent, updateEvent, deleteEvent }
}
