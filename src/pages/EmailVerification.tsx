import { useEffect, useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'

const RESEND_COOLDOWN_SEC = 60

type VerificationStatus = 'loading' | 'pending' | 'verified' | 'unauthenticated' | 'error'

export default function EmailVerification() {
  const navigate = useNavigate()
  const [status, setStatus] = useState<VerificationStatus>('loading')
  const [email, setEmail] = useState<string | null>(null)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [isResending, setIsResending] = useState(false)

  const checkSession = useCallback(async () => {
    if (!supabase) {
      setStatus('error')
      return
    }
    try {
      const { data: { session }, error } = await supabase.auth.getSession()
      if (error) {
        setStatus('error')
        return
      }
      if (!session?.user) {
        setStatus('unauthenticated')
        return
      }
      setEmail(session.user.email ?? null)
      const confirmed = !!session.user.email_confirmed_at
      setStatus(confirmed ? 'verified' : 'pending')
    } catch {
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    checkSession()
  }, [checkSession])

  useEffect(() => {
    if (!supabase) return
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setEmail(session.user.email ?? null)
        if (session.user.email_confirmed_at) setStatus('verified')
      }
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (status === 'verified') {
      const t = setTimeout(() => navigate('/dashboard', { replace: true }), 2000)
      return () => clearTimeout(t)
    }
  }, [status, navigate])

  useEffect(() => {
    if (resendCooldown <= 0) return
    const id = setInterval(() => setResendCooldown((c) => (c <= 1 ? 0 : c - 1)), 1000)
    return () => clearInterval(id)
  }, [resendCooldown])

  const handleResend = async () => {
    if (!supabase || !email || isResending || resendCooldown > 0) return
    setIsResending(true)
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      })
      if (error) {
        toast.error(error.message ?? 'Failed to send verification email')
        return
      }
      toast.success('Verification email sent. Check your inbox.')
      setResendCooldown(RESEND_COOLDOWN_SEC)
    } catch {
      toast.error('Something went wrong. Try again later.')
    } finally {
      setIsResending(false)
    }
  }

  if (status === 'unauthenticated') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md animate-fade-in-up border-border bg-card">
          <CardHeader className="space-y-1 text-center">
            <Link to="/" className="text-2xl font-bold text-primary">Atlas</Link>
            <CardTitle className="text-2xl">Sign in required</CardTitle>
            <CardDescription>
              You need to sign in before verifying your email.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <Link to="/login">Log in</Link>
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="font-medium text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md animate-fade-in-up border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-10 w-10 animate-spin text-primary" aria-hidden />
            <p className="mt-4 text-sm text-muted-foreground">Checking verification status…</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md animate-fade-in-up border-border bg-card">
          <CardHeader className="space-y-1 text-center">
            <Link to="/" className="text-2xl font-bold text-primary">Atlas</Link>
            <CardTitle className="text-2xl flex items-center justify-center gap-2">
              <AlertCircle className="h-6 w-6 text-destructive" />
              Something went wrong
            </CardTitle>
            <CardDescription>
              We couldn&apos;t load your verification status. Please try again or sign in.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-2">
              <Button asChild>
                <Link to="/login">Back to log in</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/">Go home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (status === 'verified') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md animate-fade-in-up border-border bg-card">
          <CardHeader className="space-y-1 text-center">
            <Link to="/" className="text-2xl font-bold text-primary">Atlas</Link>
            <CardTitle className="text-2xl flex items-center justify-center gap-2 text-primary">
              <CheckCircle2 className="h-6 w-6" aria-hidden />
              Email verified
            </CardTitle>
            <CardDescription>
              Your email is verified. Redirecting you to the dashboard…
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-6">
            <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md animate-fade-in-up border-border bg-card">
        <CardHeader className="space-y-1 text-center">
          <Link to="/" className="text-2xl font-bold text-primary">Atlas</Link>
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <Mail className="h-6 w-6 text-primary" aria-hidden />
            Verify your email
          </CardTitle>
          <CardDescription>
            We sent a verification link to <strong className="text-foreground">{email}</strong>. Click the link in that email to confirm your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm text-foreground">
            <p className="font-medium">Haven&apos;t received the email?</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
              <li>Check your spam or promotions folder</li>
              <li>Make sure you entered the correct email address</li>
              <li>Wait a few minutes and request a new link below</li>
            </ul>
          </div>
          <Button
            type="button"
            className="w-full"
            onClick={handleResend}
            disabled={isResending || resendCooldown > 0}
          >
            {isResending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Sending…
              </>
            ) : resendCooldown > 0 ? (
              `Resend link in ${resendCooldown}s`
            ) : (
              'Resend verification email'
            )}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            <Link to="/login" className="font-medium text-primary hover:underline">
              Back to log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
