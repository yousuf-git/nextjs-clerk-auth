import { auth } from "@clerk/nextjs/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Settings,
  ExternalLink,
  Shield,
  Key,
  Globe,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default async function SettingsPage() {
  const { sessionClaims } = await auth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Application configuration and Clerk instance settings
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Instance Info
            </CardTitle>
            <CardDescription>Current Clerk instance details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground">Issuer</p>
              <p className="text-sm font-mono break-all">
                {sessionClaims?.iss ?? "N/A"}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-xs text-muted-foreground">
                Session Token Subject
              </p>
              <p className="text-sm font-mono break-all">
                {sessionClaims?.sub ?? "N/A"}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-xs text-muted-foreground">
                Authorized Parties
              </p>
              <div className="mt-1 flex flex-wrap gap-1">
                {sessionClaims?.azp ? (
                  <Badge variant="outline" className="font-mono text-xs">
                    {sessionClaims.azp}
                  </Badge>
                ) : (
                  <span className="text-sm text-muted-foreground">N/A</span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Session Token Claims
            </CardTitle>
            <CardDescription>
              Raw JWT claims from current session
            </CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="rounded-lg bg-muted p-4 text-xs overflow-auto max-h-64">
              {JSON.stringify(sessionClaims, null, 2)}
            </pre>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Custom Token Template
            </CardTitle>
            <CardDescription>
              How to configure custom JWT claims
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              To add custom claims to session tokens, configure the JWT template
              in the Clerk Dashboard:
            </p>
            <div className="rounded-lg bg-muted p-4">
              <p className="mb-2 text-xs font-semibold text-muted-foreground">
                Custom claims JSON:
              </p>
              <pre className="text-xs">
                {JSON.stringify(
                  {
                    metadata: "{{user.public_metadata}}",
                    role: "{{user.public_metadata.role}}",
                  },
                  null,
                  2
                )}
              </pre>
            </div>
            <a
              href="https://dashboard.clerk.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="gap-2">
                Open Clerk Dashboard
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Environment
            </CardTitle>
            <CardDescription>Current environment configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Sign In URL</span>
              <Badge variant="outline" className="font-mono text-xs">
                {process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL ?? "/sign-in"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Sign Up URL</span>
              <Badge variant="outline" className="font-mono text-xs">
                {process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL ?? "/sign-up"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">After Sign In</span>
              <Badge variant="outline" className="font-mono text-xs">
                {process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL ?? "/"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">After Sign Up</span>
              <Badge variant="outline" className="font-mono text-xs">
                {process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL ?? "/"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Webhooks
            </CardTitle>
            <CardDescription>
              Clerk webhook endpoint configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              This application has a webhook endpoint at{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                /api/webhooks/clerk
              </code>{" "}
              that handles user events (created, updated, deleted).
            </p>
            <div className="rounded-lg bg-muted p-4">
              <p className="mb-2 text-xs font-semibold text-muted-foreground">
                Supported events:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "user.created",
                  "user.updated",
                  "user.deleted",
                  "session.created",
                  "session.ended",
                ].map((event) => (
                  <Badge key={event} variant="secondary" className="text-xs">
                    {event}
                  </Badge>
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Configure the webhook URL in your Clerk Dashboard and set the{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                CLERK_WEBHOOK_SECRET
              </code>{" "}
              environment variable.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
