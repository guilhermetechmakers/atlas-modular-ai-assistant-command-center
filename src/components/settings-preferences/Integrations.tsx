import { Github, Calendar, Link2, Check } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface IntegrationItem {
  id: string
  name: string
  description: string
  connected: boolean
  icon?: React.ReactNode
}

export interface IntegrationsProps {
  items?: IntegrationItem[]
  isLoading?: boolean
  onConnect?: (id: string) => void
  onDisconnect?: (id: string) => void
  className?: string
}

const defaultIntegrations: IntegrationItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    description: 'Repos, issues, and project sync',
    connected: false,
    icon: <Github className="h-5 w-5" />,
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Events, scheduling, and trip planning',
    connected: false,
    icon: <Calendar className="h-5 w-5" />,
  },
]

export function Integrations({
  items = defaultIntegrations,
  isLoading,
  onConnect,
  onDisconnect,
  className,
}: IntegrationsProps) {
  if (isLoading) {
    return (
      <Card className={cn('border-border bg-card', className)}>
        <CardHeader>
          <CardTitle className="text-lg">Integrations</CardTitle>
          <CardDescription>GitHub, Google Calendar, OAuth tokens, connector management.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-20 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn('border-border bg-card transition-all duration-200 hover:shadow-card-hover', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-white">
          <Link2 className="h-5 w-5 text-primary" />
          Integrations
        </CardTitle>
        <CardDescription>
          Connect GitHub, Google Calendar, and manage OAuth tokens and connectors.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-8 text-center">
            <Link2 className="h-10 w-10 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">No integrations configured.</p>
            <p className="text-xs text-muted-foreground">Connect a service to get started.</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-[#1C1C1E] p-4 transition-all duration-200 hover:border-primary/30 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-primary">
                  {item.icon}
                </div>
                <div>
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {item.connected ? (
                  <>
                    <span className="flex items-center gap-1 text-sm text-[rgb(34,211,238)]">
                      <Check className="h-4 w-4" /> Connected
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDisconnect?.(item.id)}
                      className="transition-transform hover:scale-[1.02]"
                    >
                      Disconnect
                    </Button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => onConnect?.(item.id)}
                    className="transition-transform hover:scale-[1.02]"
                  >
                    Connect
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
