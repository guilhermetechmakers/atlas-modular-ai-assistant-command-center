import { Bot } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export default function Agents() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">Agent Builder & Skills Registry</h1>
        <p className="mt-1 text-muted-foreground">Create custom agents and manage skills.</p>
      </div>
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            Skill registry
          </CardTitle>
          <CardDescription>Agent creation form, memory viewer, approval policy, test console.</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-48 w-full rounded-lg" />
          <Button className="mt-4" disabled>Create agent (coming soon)</Button>
        </CardContent>
      </Card>
    </div>
  )
}
