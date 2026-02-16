import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background px-4 py-12 md:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-white">Terms of Service</h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder. Replace with your terms of service content.
        </p>
        <Button variant="outline" className="mt-8" asChild>
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </div>
  )
}
