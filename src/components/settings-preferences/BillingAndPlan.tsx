import { CreditCard, Receipt, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface BillingAndPlanProps {
  /** Current plan name */
  planName?: string
  /** Optional billing status (e.g. "Active", "Trial") */
  status?: string
  /** Whether data is loading */
  isLoading?: boolean
  /** Callback for upgrade CTA */
  onUpgrade?: () => void
  /** Callback to view invoices */
  onViewInvoices?: () => void
  className?: string
}

export function BillingAndPlan({
  planName = 'Free',
  status = 'Active',
  isLoading,
  onUpgrade,
  onViewInvoices,
  className,
}: BillingAndPlanProps) {
  if (isLoading) {
    return (
      <Card className={cn('border-border bg-card', className)}>
        <CardHeader>
          <CardTitle className="text-lg">Billing & Plan</CardTitle>
          <CardDescription>View plan, upgrade, invoices (if SaaS).</CardDescription>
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
          <CreditCard className="h-5 w-5 text-primary" />
          Billing & Plan
        </CardTitle>
        <CardDescription>
          View your plan, upgrade, and access invoices (SaaS).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-[#1C1C1E] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-white">{planName}</p>
              <p className="text-sm text-muted-foreground">{status}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onUpgrade}
            className="transition-transform hover:scale-[1.02]"
          >
            Upgrade plan
          </Button>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Receipt className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-foreground">Invoices</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewInvoices}
            className="text-primary transition-transform hover:scale-[1.02]"
          >
            View invoices
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
