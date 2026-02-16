import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  BookOpen,
  Calendar,
  Wallet,
  Bot,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

const navMain = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Projects', url: '/dashboard/projects', icon: FolderGit2 },
  { title: 'Content', url: '/dashboard/content', icon: FileText },
  { title: 'Research', url: '/dashboard/research', icon: BookOpen },
  { title: 'Calendar & Travel', url: '/dashboard/calendar', icon: Calendar },
  { title: 'Finance', url: '/dashboard/finance', icon: Wallet },
  { title: 'Agent Builder', url: '/dashboard/agents', icon: Bot },
]

const navSecondary = [
  { title: 'Settings', url: '/dashboard/settings', icon: Settings },
  { title: 'Audit Logs', url: '/dashboard/audit', icon: ClipboardList },
]

const navAdmin = [
  { title: 'Admin', url: '/dashboard/admin', icon: ShieldCheck },
]

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const isActive = (url: string) => {
    if (url === '/dashboard') return location.pathname === '/dashboard'
    return location.pathname.startsWith(url)
  }

  return (
    <aside
      className={cn(
        'flex flex-col border-r border-border bg-[#232326] transition-[width] duration-200',
        collapsed ? 'w-[72px]' : 'w-64'
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b border-border px-3">
        {!collapsed && (
          <Link to="/dashboard" className="flex items-center gap-2 font-semibold text-white">
            <span className="text-primary">Atlas</span>
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
      <ScrollArea className="flex-1 py-4">
        {!collapsed && (
          <div className="px-3 pb-2">
            <div className="flex h-9 items-center gap-2 rounded-lg bg-muted/50 px-3 text-sm text-muted-foreground">
              <Search className="h-4 w-4 shrink-0" />
              <span>Search...</span>
            </div>
          </div>
        )}
        <nav className="space-y-1 px-2">
          {navMain.map((item) => (
            <Link key={item.url} to={item.url}>
              <span
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive(item.url)
                    ? 'bg-primary/10 text-primary border-l-2 border-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  collapsed && 'justify-center px-2'
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && item.title}
              </span>
            </Link>
          ))}
        </nav>
        <Separator className="my-4" />
        <nav className="space-y-1 px-2">
          {navSecondary.map((item) => (
            <Link key={item.url} to={item.url}>
              <span
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive(item.url)
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  collapsed && 'justify-center px-2'
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && item.title}
              </span>
            </Link>
          ))}
        </nav>
        <nav className="mt-4 space-y-1 px-2">
          {navAdmin.map((item) => (
            <Link key={item.url} to={item.url}>
              <span
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                  collapsed && 'justify-center px-2'
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && item.title}
              </span>
            </Link>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  )
}
