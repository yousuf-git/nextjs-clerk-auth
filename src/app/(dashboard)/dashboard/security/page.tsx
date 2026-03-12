"use client";

import { UserProfile } from "@clerk/nextjs";

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Security</h1>
        <p className="text-muted-foreground">
          Manage your passwords, two-factor authentication, and active sessions
        </p>
      </div>
      <UserProfile
        routing="hash"
        appearance={{
          elements: {
            rootBox: "w-full",
            cardBox: "w-full shadow-none",
            card: "w-full shadow-none border rounded-xl",
            navbar: "hidden",
            navbarMobileMenuRow: "hidden",
            headerTitle: "text-lg font-semibold",
            headerSubtitle: "text-sm text-muted-foreground",
            pageScrollBox: "p-0",
            footer: "hidden",
          },
        }}
      />
    </div>
  );
}
