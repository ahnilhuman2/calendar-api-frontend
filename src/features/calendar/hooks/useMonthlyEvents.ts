import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { eventsApi } from '@/features/calendar/api/eventsApi'
import type { CalendarEvent } from '@/features/calendar/types'
import { parseDateKey } from '@/shared/utils/date'

export function useMonthlyEvents(year: number, month: number) {
  const query = useQuery({
    queryKey: ['events', year, month],
    queryFn: async () => {
      const { data } = await eventsApi.getMonthlyEvents(year, month)
      return data
    },
  })

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>()
    if (!query.data) return map

    for (const event of query.data) {
      const key = parseDateKey(event.start)
      const list = map.get(key) ?? []
      list.push(event)
      map.set(key, list)
    }

    return map
  }, [query.data])

  return {
    events: query.data ?? [],
    eventsByDate,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  }
}
