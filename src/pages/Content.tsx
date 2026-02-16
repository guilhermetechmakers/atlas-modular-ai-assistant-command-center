import { FileText } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export default function Content() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Content Pipeline</h1>
        <p className="mt-1 text-muted-foreground">Ideas → drafts → schedule → publish.</p>
      </div>
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Ideas & drafts
          </CardTitle>
          <CardDescription>Content calendar and asset manager.</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-32 w-full rounded-lg" />
          <Button className="mt-4" disabled>Add content (coming soon)</Button>
        </CardContent>
      </Card>
    </div>
  )
}
