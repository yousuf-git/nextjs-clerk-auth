import { clerkClient } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Mail,
  Calendar,
  Globe,
  Key,
  Shield,
  Phone,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RoleManager } from "./role-manager";
import { UserActionBar } from "./user-actions";

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = await clerkClient();

  let user;
  try {
    user = await client.users.getUser(id);
  } catch {
    notFound();
  }

  const role =
    (user.publicMetadata as { role?: string })?.role ?? "user";
  const initials =
    `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() ||
    "U";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/users">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back to Users
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle>User Profile</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.imageUrl} />
              <AvatarFallback className="text-3xl">{initials}</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <p className="text-lg font-semibold">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-sm text-muted-foreground">
                {user.emailAddresses[0]?.emailAddress}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant={role === "admin" ? "default" : "secondary"}
                  className="capitalize"
                >
                  <Shield className="mr-1 h-3 w-3" />
                  {role}
                </Badge>
                {user.banned && (
                  <Badge variant="destructive">Banned</Badge>
                )}
              </div>
            </div>
            <Separator />
            <RoleManager userId={user.id} currentRole={role} />
            <UserActionBar
              userId={user.id}
              firstName={user.firstName ?? ""}
              lastName={user.lastName ?? ""}
              isBanned={user.banned}
            />
          </CardContent>
        </Card>

        {/* Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>User Details</CardTitle>
            <CardDescription>Complete account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Key className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">User ID</p>
                  <p className="text-sm font-mono break-all">{user.id}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    Email Addresses
                  </p>
                  {user.emailAddresses.map((email) => (
                    <p key={email.id} className="text-sm">
                      {email.emailAddress}
                      {email.id === user.primaryEmailAddressId && (
                        <Badge variant="outline" className="ml-2 text-xs">
                          Primary
                        </Badge>
                      )}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm">
                    {user.phoneNumbers?.[0]?.phoneNumber ?? "Not provided"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    External Accounts
                  </p>
                  {user.externalAccounts?.length ? (
                    user.externalAccounts.map((account) => (
                      <p key={account.id} className="text-sm capitalize">
                        {account.provider} ({account.emailAddress})
                      </p>
                    ))
                  ) : (
                    <p className="text-sm">None</p>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Created</p>
                  <p className="text-sm">
                    {new Date(user.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Last Active</p>
                  <p className="text-sm">
                    {user.lastActiveAt
                      ? new Date(user.lastActiveAt).toLocaleString()
                      : "Never"}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Metadata */}
            <div>
              <h3 className="mb-3 text-sm font-semibold">Public Metadata</h3>
              <pre className="rounded-lg bg-muted p-4 text-xs overflow-auto">
                {JSON.stringify(user.publicMetadata, null, 2)}
              </pre>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">Private Metadata</h3>
              <pre className="rounded-lg bg-muted p-4 text-xs overflow-auto">
                {JSON.stringify(user.privateMetadata, null, 2)}
              </pre>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">Unsafe Metadata</h3>
              <pre className="rounded-lg bg-muted p-4 text-xs overflow-auto">
                {JSON.stringify(user.unsafeMetadata, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
