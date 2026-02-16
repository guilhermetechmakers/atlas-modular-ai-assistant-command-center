import { FolderGit2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export default function Projects() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Projects</h1>
        <p className="mt-1 text-muted-foreground">GitHub repos and project management.</p>
      </div>
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderGit2 className="h-5 w-5 text-primary" />
            Repo selector
          </CardTitle>
          <CardDescription>Connect a repo to manage issues and roadmap.</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full rounded-lg" />
          <p className="mt-4 text-sm text-muted-foreground">Activity feed, issue list, and AI PM actions will appear here.</p>
          <Button className="mt-4" disabled>Connect GitHub (coming soon)</Button>
        </CardContent>
      </Card>
    </div>
  )
}
