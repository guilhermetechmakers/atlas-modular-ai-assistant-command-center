import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import Landing from '@/pages/Landing'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import PasswordReset from '@/pages/PasswordReset'
import EmailVerification from '@/pages/EmailVerification'
import Dashboard from '@/pages/Dashboard'
import Projects from '@/pages/Projects'
import Content from '@/pages/Content'
import Research from '@/pages/Research'
import Calendar from '@/pages/Calendar'
import Finance from '@/pages/Finance'
import Agents from '@/pages/Agents'
import Preferences from '@/pages/Settings/Preferences'
import Admin from '@/pages/Admin'
import Audit from '@/pages/Audit'
import NotFound from '@/pages/NotFound'
import Error500 from '@/pages/Error500'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'
import Help from '@/pages/Help'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<PasswordReset />} />
          <Route path="/verify-email" element={<EmailVerification />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/help" element={<Help />} />
          <Route path="/error" element={<Error500 />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="content" element={<Content />} />
            <Route path="research" element={<Research />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="finance" element={<Finance />} />
            <Route path="agents" element={<Agents />} />
            <Route path="settings" element={<Preferences />} />
            <Route path="settings/preferences" element={<Preferences />} />
            <Route path="admin" element={<Admin />} />
            <Route path="audit" element={<Audit />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgb(var(--card))',
            border: '1px solid rgb(var(--border))',
            color: 'rgb(var(--card-foreground))',
          },
        }}
      />
    </QueryClientProvider>
  )
}
