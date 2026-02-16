import { ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'

export default function Admin() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Admin Dashboard</h1>
        <p className="mt-1 text-muted-foreground">User management, skill approval queue, audit logs.</p>
      </div>
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="bg-muted border border-border">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="skills">Skill approval</TabsTrigger>
          <TabsTrigger value="audit">Audit logs</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>
        <TabsContent value="users">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                User management
              </CardTitle>
              <CardDescription>Roles and usage analytics.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="skills">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Skill approval queue</CardTitle>
              <CardDescription>Approve or reject third-party skills.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-32 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="audit">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Audit logs</CardTitle>
              <CardDescription>Append-only audit log viewer.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="system">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>System settings</CardTitle>
              <CardDescription>Retention and backup policy.</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-24 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
