import { useState, useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Menu, Bell } from 'lucide-react'
import { AppSidebar } from './AppSidebar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabase'

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authCheck, setAuthCheck] = useState<'loading' | 'allowed' | 'redirect'>('loading')
  const navigate = useNavigate()

  useEffect(() => {
    if (!supabase) {
      setAuthCheck('allowed')
      return
    }
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        setAuthCheck('redirect')
        return
      }
      if (!session?.user) {
        navigate('/login', { replace: true })
        setAuthCheck('redirect')
        return
      }
      if (!session.user.email_confirmed_at) {
        navigate('/verify-email', { replace: true })
        setAuthCheck('redirect')
        return
      }
      setAuthCheck('allowed')
    })
  }, [navigate])

  if (authCheck === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-label="Loading" />
      </div>
    )
  }

  if (authCheck === 'redirect') {
    return null
  }

  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden md:block">
        <AppSidebar />
      </div>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 transform border-r border-border bg-[#232326] transition-transform duration-200 md:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <AppSidebar />
      </div>
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-[#232326] px-4 md:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1" />
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
