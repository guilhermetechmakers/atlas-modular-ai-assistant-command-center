import { Settings as SettingsIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'

export default function Settings() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Settings</h1>
        <p className="mt-1 text-muted-foreground">Profile, integrations, security, and backup.</p>
      </div>
      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="bg-muted border border-border">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="space-y-4">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5 text-primary" />
                Profile
              </CardTitle>
              <CardDescription>Avatar and display name.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-24 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="integrations">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
              <CardDescription>GitHub, Google Calendar, and more.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-32 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="security">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>2FA and session management.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="billing">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Billing & plan</CardTitle>
              <CardDescription>Export & backup, self-host docs.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
