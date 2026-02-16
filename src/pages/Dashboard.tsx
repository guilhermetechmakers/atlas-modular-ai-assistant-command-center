import { Link } from 'react-router-dom'
import { Search, FolderGit2, FileText, Wallet, Bot, ClipboardList } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Command Center</h1>
        <p className="mt-1 text-muted-foreground">Your daily summary and agent prompts.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search repos, notes, events, transactions..."
          className="pl-10 h-12 rounded-xl border-border bg-card text-base"
        />
      </div>

      <section>
        <h2 className="text-lg font-semibold text-white mb-4">Today</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FolderGit2 className="h-4 w-4 text-primary" />
                GitHub summary
              </CardTitle>
              <CardDescription>Recent activity across your repos</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full rounded-lg" />
              <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
                <Link to="/dashboard/projects">View projects</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Content pipeline
              </CardTitle>
              <CardDescription>Drafts and scheduled items</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full rounded-lg" />
              <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
                <Link to="/dashboard/content">View content</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Wallet className="h-4 w-4 text-primary" />
                Finance snapshot
              </CardTitle>
              <CardDescription>Budget and runway</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full rounded-lg" />
              <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
                <Link to="/dashboard/finance">View finance</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-white mb-4">Agent activity</h2>
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Bot className="h-12 w-12 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">No recent agent activity.</p>
              <p className="text-xs text-muted-foreground">Ask &quot;What should I do today?&quot; to get started.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link to="/dashboard/audit">
            <ClipboardList className="mr-2 h-4 w-4" />
            Audit logs
          </Link>
        </Button>
      </div>
    </div>
  )
}
