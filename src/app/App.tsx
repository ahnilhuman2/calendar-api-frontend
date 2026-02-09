import { AppProviders } from '@/app/providers'
import { Layout } from '@/shared/ui'
import { CalendarPage } from '@/features/calendar/pages/CalendarPage'

export default function App() {
  return (
    <AppProviders>
      <Layout>
        <CalendarPage />
      </Layout>
    </AppProviders>
  )
}
