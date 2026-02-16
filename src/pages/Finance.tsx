import { Wallet } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export default function Finance() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Finance Cockpit</h1>
        <p className="mt-1 text-muted-foreground">Transactions, invoices, budget & runway.</p>
      </div>
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Ledger
          </CardTitle>
          <CardDescription>CSV import and AI finance tools.</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-40 w-full rounded-lg" />
          <Button className="mt-4" disabled>Import CSV (coming soon)</Button>
        </CardContent>
      </Card>
    </div>
  )
}
