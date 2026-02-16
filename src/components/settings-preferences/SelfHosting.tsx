import { Server, BookOpen, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface SelfHostingProps {
  /** Whether this instance is self-hosted */
  isSelfHosted?: boolean
  /** Current version (e.g. "1.0.0") */
  version?: string
  /** Whether data is loading */
  isLoading?: boolean
  /** Callback to open Docker/self-host docs */
  onOpenDocs?: () => void
  /** Callback to check for updates (self-host) */
  onCheckUpdates?: () => void
  className?: string
}

export function SelfHosting({
  isSelfHosted = false,
  version = '1.0.0',
  isLoading,
  onOpenDocs,
  onCheckUpdates,
  className,
}: SelfHostingProps) {
  if (isLoading) {
    return (
      <Card className={cn('border-border bg-card', className)}>
        <CardHeader>
          <CardTitle className="text-lg">Self-hosting</CardTitle>
          <CardDescription>Docker deployment docs and update controls.</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full rounded-lg" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn('border-border bg-card transition-all duration-200 hover:shadow-card-hover', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-white">
          <Server className="h-5 w-5 text-primary" />
          Self-hosting
        </CardTitle>
        <CardDescription>
          Docker deployment documentation and update controls for self-hosted instances.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-[#1C1C1E] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-white">Deployment guide</p>
              <p className="text-sm text-muted-foreground">
                Docker Compose, environment variables, and backups.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenDocs}
            className="transition-transform hover:scale-[1.02]"
          >
            Open docs
          </Button>
        </div>
        {isSelfHosted && (
          <div className="flex flex-col gap-3 rounded-xl border border-border bg-[#1C1C1E] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <RefreshCw className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-white">Updates</p>
                <p className="text-sm text-muted-foreground">Current version: {version}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onCheckUpdates}
              className="transition-transform hover:scale-[1.02]"
            >
              Check for updates
            </Button>
          </div>
        )}
        {!isSelfHosted && (
          <p className="text-sm text-muted-foreground">
            You are on the hosted Atlas service. To self-host, see the deployment guide above.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
