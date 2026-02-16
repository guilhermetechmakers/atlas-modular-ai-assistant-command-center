import { useEffect, useState } from 'react'
import { User, Link2, Shield, CreditCard, Database, Server } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ProfileSettings,
  Integrations,
  Security,
  BillingAndPlan,
  ExportAndBackup,
  SelfHosting,
} from '@/components/settings-preferences'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

export default function Preferences() {
  const [user, setUser] = useState<{ id: string; email?: string; user_metadata?: { full_name?: string; avatar_url?: string } } | null>(null)
  const [authLoading, setAuthLoading] = useState(true)

  useEffect(() => {
    document.title = 'Settings | Atlas'
    return () => {
      document.title = 'Atlas'
    }
  }, [])

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false)
      return
    }
    supabase.auth.getUser().then(({ data: { user: u } }) => {
      setUser(u ?? null)
      setAuthLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const displayName = user?.user_metadata?.full_name ?? user?.email?.split('@')[0] ?? ''
  const email = user?.email ?? ''
  const avatarUrl = user?.user_metadata?.avatar_url ?? null

  return (
    <div className={cn('space-y-8 animate-fade-in-up')}>
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Profile, integrations, security, billing, export & backup, and self-host configuration.
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="inline-flex h-11 w-full flex-wrap items-center justify-start gap-1 rounded-xl border border-border bg-[#232326] p-1 sm:flex-nowrap">
          <TabsTrigger
            value="profile"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
          >
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="integrations"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
          >
            <Link2 className="h-4 w-4" />
            Integrations
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
          >
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger
            value="billing"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
          >
            <CreditCard className="h-4 w-4" />
            Billing
          </TabsTrigger>
          <TabsTrigger
            value="export"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
          >
            <Database className="h-4 w-4" />
            Export & Backup
          </TabsTrigger>
          <TabsTrigger
            value="selfhost"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm"
          >
            <Server className="h-4 w-4" />
            Self-hosting
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <ProfileSettings
            key={user?.id ?? 'guest'}
            name={displayName}
            email={email}
            avatarUrl={avatarUrl}
            isLoading={authLoading}
          />
        </TabsContent>
        <TabsContent value="integrations" className="mt-6">
          <Integrations />
        </TabsContent>
        <TabsContent value="security" className="mt-6">
          <Security />
        </TabsContent>
        <TabsContent value="billing" className="mt-6">
          <BillingAndPlan />
        </TabsContent>
        <TabsContent value="export" className="mt-6">
          <ExportAndBackup />
        </TabsContent>
        <TabsContent value="selfhost" className="mt-6">
          <SelfHosting />
        </TabsContent>
      </Tabs>
    </div>
  )
}
