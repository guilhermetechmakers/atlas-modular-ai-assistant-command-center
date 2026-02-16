import { Link } from 'react-router-dom'
import { HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Help() {
  return (
    <div className="min-h-screen bg-background px-4 py-12 md:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <HelpCircle className="h-8 w-8 text-primary" />
          About & Help
        </h1>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Docs hub</CardTitle>
            <CardDescription>Searchable docs, FAQ, contact form, changelog.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Self-host and onboarding documentation will appear here.
            </p>
            <Button variant="outline" className="mt-4" asChild>
              <Link to="/">Back to home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
