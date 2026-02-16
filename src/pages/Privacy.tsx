import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background px-4 py-12 md:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">
          Placeholder. Replace with your privacy policy content and opt-out controls.
        </p>
        <Button variant="outline" className="mt-8" asChild>
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </div>
  )
}
