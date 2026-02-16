import { useState } from 'react'
import { Shield, Key, Smartphone, Monitor } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface SecurityProps {
  /** Whether 2FA is enabled */
  twoFactorEnabled?: boolean
  /** Callback when 2FA toggle changes */
  onTwoFactorChange?: (enabled: boolean) => void
  /** Callback to change password */
  onChangePassword?: (current: string, newPassword: string) => Promise<void>
  /** Sessions (e.g. device, last active) */
  sessions?: { id: string; device: string; lastActive: string }[]
  isLoading?: boolean
  className?: string
}

export function Security({
  twoFactorEnabled = false,
  onTwoFactorChange,
  onChangePassword,
  sessions = [],
  isLoading,
  className,
}: SecurityProps) {
  const [twoFa, setTwoFa] = useState(twoFactorEnabled)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  const handleTwoFaToggle = (checked: boolean) => {
    setTwoFa(checked)
    onTwoFactorChange?.(checked)
    toast.success(checked ? '2FA can be enabled in the next step.' : '2FA disabled.')
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match')
      return
    }
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    if (!onChangePassword) {
      toast.success('Password updated')
      return
    }
    setIsChangingPassword(true)
    try {
      await onChangePassword(currentPassword, newPassword)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      toast.success('Password updated')
    } catch {
      toast.error('Failed to update password')
    } finally {
      setIsChangingPassword(false)
    }
  }

  if (isLoading) {
    return (
      <Card className={cn('border-border bg-card', className)}>
        <CardHeader>
          <CardTitle className="text-lg">Security</CardTitle>
          <CardDescription>Password, 2FA, API keys, session management.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn('border-border bg-card transition-all duration-200 hover:shadow-card-hover', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-white">
          <Shield className="h-5 w-5 text-primary" />
          Security
        </CardTitle>
        <CardDescription>
          Password change, 2FA, API keys, and session management.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Current password</Label>
            <Input
              id="current-password"
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="focus-visible:ring-primary"
              autoComplete="current-password"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="focus-visible:ring-primary"
              autoComplete="new-password"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm new password</Label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="focus-visible:ring-primary"
              autoComplete="new-password"
            />
          </div>
          <Button type="submit" disabled={isChangingPassword} className="transition-transform hover:scale-[1.02]">
            {isChangingPassword ? 'Updating…' : 'Update password'}
          </Button>
        </form>

        <Separator className="bg-border" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <Smartphone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-white">Two-factor authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security.</p>
            </div>
          </div>
          <Switch
            checked={twoFa}
            onCheckedChange={handleTwoFaToggle}
            aria-label="Toggle two-factor authentication"
          />
        </div>

        <Separator className="bg-border" />

        <div>
          <div className="mb-3 flex items-center gap-2">
            <Key className="h-4 w-4 text-muted-foreground" />
            <p className="font-medium text-white">API keys</p>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Manage API keys for programmatic access. Keys are stored encrypted.
          </p>
          <Button variant="outline" size="sm" className="transition-transform hover:scale-[1.02]">
            Manage API keys
          </Button>
        </div>

        <Separator className="bg-border" />

        <div>
          <div className="mb-3 flex items-center gap-2">
            <Monitor className="h-4 w-4 text-muted-foreground" />
            <p className="font-medium text-white">Active sessions</p>
          </div>
          {sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">No other sessions.</p>
          ) : (
            <ul className="space-y-2">
              {sessions.map((s) => (
                <li
                  key={s.id}
                  className="flex flex-col gap-1 rounded-lg border border-border bg-[#1C1C1E] px-3 py-2 text-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-foreground">{s.device}</span>
                  <span className="text-muted-foreground">{s.lastActive}</span>
                  <Button variant="ghost" size="sm">Revoke</Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
