import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { User, Camera } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

const profileSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email'),
})

type ProfileFormValues = z.infer<typeof profileSchema>

export interface ProfileSettingsProps {
  /** Display name */
  name?: string | null
  /** Email (may be read-only if from OAuth) */
  email?: string | null
  /** Avatar URL */
  avatarUrl?: string | null
  /** Whether profile is loading */
  isLoading?: boolean
  /** Callback when profile is saved */
  onSave?: (values: ProfileFormValues) => Promise<void>
  className?: string
}

export function ProfileSettings({
  name = '',
  email = '',
  avatarUrl,
  isLoading,
  onSave,
  className,
}: ProfileSettingsProps) {
  const [isSaving, setIsSaving] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: name ?? '', email: email ?? '' },
  })

  const onSubmit = async (values: ProfileFormValues) => {
    if (!onSave) {
      toast.success('Profile updated')
      return
    }
    setIsSaving(true)
    try {
      await onSave(values)
      toast.success('Profile updated')
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setIsSaving(false)
    }
  }

  const initials = (name || email || 'U').slice(0, 2).toUpperCase()

  if (isLoading) {
    return (
      <Card className={cn('border-border bg-card', className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-5 w-5 text-primary" />
            Profile
          </CardTitle>
          <CardDescription>Name, email, and avatar.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <Skeleton className="h-10 w-full max-w-sm" />
          <Skeleton className="h-10 w-full max-w-sm" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn('border-border bg-card transition-all duration-200 hover:shadow-card-hover', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-white">
          <User className="h-5 w-5 text-primary" />
          Profile
        </CardTitle>
        <CardDescription>Update your name, email, and avatar.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative">
            <Avatar className="h-20 w-20 rounded-full border-2 border-border">
              <AvatarImage src={avatarUrl ?? undefined} alt={name ?? 'Avatar'} />
              <AvatarFallback className="rounded-full bg-primary/20 text-lg font-medium text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full border border-border shadow"
              aria-label="Change avatar"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Upload a profile photo. We support JPG, PNG or WebP.
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profile-name">Display name</Label>
            <Input
              id="profile-name"
              placeholder="Your name"
              className="focus-visible:ring-primary"
              {...register('name')}
            />
            {errors.name && (
              <p className="text-xs text-destructive" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="profile-email">Email</Label>
            <Input
              id="profile-email"
              type="email"
              placeholder="you@example.com"
              className="focus-visible:ring-primary"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-xs text-destructive" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>
          <Button type="submit" disabled={isSaving} className="transition-transform hover:scale-[1.02]">
            {isSaving ? 'Saving…' : 'Save changes'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
