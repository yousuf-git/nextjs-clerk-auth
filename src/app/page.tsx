import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Shield, ArrowRight, Users, Lock, Key } from "lucide-react";

export default async function HomePage() {
  const { userId, sessionClaims } = await auth();

  if (userId) {
    const role = (sessionClaims?.metadata as { role?: string })?.role;
    redirect(role === "admin" ? "/admin/dashboard" : "/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Shield className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold">Clerk Auth Demo</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/sign-in">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/sign-up">
              <Button>
                Get started <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Shield className="h-3.5 w-3.5" />
            Next.js + Clerk Authentication
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Role-Based Auth
            <span className="block text-primary">Made Simple</span>
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg text-muted-foreground">
            A comprehensive demo of Clerk authentication with Google OAuth,
            role-based access control, custom JWT tokens, and a full admin
            dashboard.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/sign-up">
              <Button size="lg" className="gap-2">
                Create account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button size="lg" variant="outline">
                Sign in
              </Button>
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl gap-6 sm:grid-cols-3">
          <div className="rounded-xl border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="mb-1 font-semibold">Google OAuth</h3>
            <p className="text-sm text-muted-foreground">
              One-click sign in with Google. No password needed.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="mb-1 font-semibold">Role-Based Access</h3>
            <p className="text-sm text-muted-foreground">
              Admin and user roles with automatic route protection.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Key className="h-5 w-5" />
            </div>
            <h3 className="mb-1 font-semibold">Custom JWT Claims</h3>
            <p className="text-sm text-muted-foreground">
              Custom payload in session tokens for flexible authorization.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Built with Next.js, Clerk, and shadcn/ui
      </footer>
    </div>
  );
}
