import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { CloudCog, Mail } from 'lucide-react'
import Link from 'next/link'

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 text-primary">
            <CloudCog className="h-8 w-8" />
            <span className="text-2xl font-bold text-foreground">CostLens</span>
          </div>
          <Card className="border-border bg-card">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
                <Mail className="h-6 w-6 text-success" />
              </div>
              <CardTitle className="text-2xl text-card-foreground">
                Check your email
              </CardTitle>
              <CardDescription>
                We&apos;ve sent you a confirmation link
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                You&apos;ve successfully signed up. Please check your email to
                confirm your account before signing in.
              </p>
              <div className="rounded-lg border border-border bg-secondary/50 p-3">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-card-foreground">Tip:</strong> To skip email confirmation for testing, go to your Supabase project Settings &gt; Auth &gt; Email and disable &quot;Confirm email&quot;.
                </p>
              </div>
              <Link
                href="/auth/login"
                className="inline-block text-sm text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Back to login
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
