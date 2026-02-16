import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Zap, Shield, Layers, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-[#232326]/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
          <span className="text-xl font-bold text-primary">Atlas</span>
          <nav className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 py-20 md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Your unified command center
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Projects, content, research, calendar, and finance in one searchable workspace—powered by modular AI agents you control.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/signup">
              <Button size="lg" className="min-w-[160px]">
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="min-w-[160px]">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-[#1C1C1E] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-white md:text-3xl">
            One workspace. Every domain.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Connect GitHub, Google Calendar, and your tools. Let domain-specific agents assist with PM, content, research, and finance—with human approval and full audit trails.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Search, title: 'Global search', desc: 'Find repos, notes, events, and transactions in one place.' },
              { icon: Layers, title: 'Modular agents', desc: 'PM, Personal, Social, Research, and Finance agents with allowlisted skills.' },
              { icon: Shield, title: 'Audit-first', desc: 'Append-only logs, approval queues, and RBAC.' },
              { icon: Zap, title: 'Self-host ready', desc: 'Docker deployment and encrypted tokens.' },
            ].map((item, i) => (
              <div
                key={item.title}
                className={cn(
                  'card-atlas p-6 animate-fade-in-up',
                )}
                style={{ animationDelay: `${0.1 * (i + 1)}s` }}
              >
                <item.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Self-host or use Atlas Cloud
          </h2>
          <p className="mt-4 text-muted-foreground">
            Run Atlas on your own infrastructure or get started in minutes with our hosted offering.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/signup">
              <Button size="lg">Get Started</Button>
            </Link>
            <Button size="lg" variant="outline" asChild>
              <a href="#docs">Self-host guide</a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-[#232326] px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <span className="text-sm text-muted-foreground">© Atlas. Unified command center for builders.</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
            <Link to="/help" className="text-sm text-muted-foreground hover:text-foreground">Help</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
