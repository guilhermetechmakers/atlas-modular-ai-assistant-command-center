import { useState } from 'react'
import { Database, Download, Settings2 } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface ExportAndBackupProps {
  /** Whether backup config is loading */
  isLoading?: boolean
  /** Callback to export workspace data */
  onExport?: () => Promise<void>
  /** Callback to open backup config (e.g. DB backup settings) */
  onBackupConfig?: () => void
  className?: string
}

export function ExportAndBackup({
  isLoading,
  onExport,
  onBackupConfig,
  className,
}: ExportAndBackupProps) {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    if (onExport) {
      setIsExporting(true)
      try {
        await onExport()
        toast.success('Export started. You will receive a download link when ready.')
      } catch {
        toast.error('Export failed. Try again later.')
      } finally {
        setIsExporting(false)
      }
    } else {
      toast.success('Export started. You will receive a download link when ready.')
    }
  }

  if (isLoading) {
    return (
      <Card className={cn('border-border bg-card', className)}>
        <CardHeader>
          <CardTitle className="text-lg">Export & Backup</CardTitle>
          <CardDescription>DB backup config, export workspace data.</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-20 w-full rounded-lg" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn('border-border bg-card transition-all duration-200 hover:shadow-card-hover', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-white">
          <Database className="h-5 w-5 text-primary" />
          Export & Backup
        </CardTitle>
        <CardDescription>
          Configure DB backups and export your workspace data (JSON/CSV + attachments).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-[#1C1C1E] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <Download className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-white">Export workspace</p>
              <p className="text-sm text-muted-foreground">
                Download all your data as a bundle (JSON/CSV + attachments).
              </p>
            </div>
          </div>
          <Button
            onClick={handleExport}
            disabled={isExporting}
            className="transition-transform hover:scale-[1.02]"
          >
            {isExporting ? 'Preparing…' : 'Export now'}
          </Button>
        </div>
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-[#1C1C1E] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <Settings2 className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-white">Backup configuration</p>
              <p className="text-sm text-muted-foreground">
                Database backup schedule and retention (self-host / admin).
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onBackupConfig}
            className="transition-transform hover:scale-[1.02]"
          >
            Configure
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
