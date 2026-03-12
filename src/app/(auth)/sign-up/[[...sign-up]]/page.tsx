import { SignUp } from "@clerk/nextjs";
import { Shield } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex flex-col items-center gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Shield className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold">Clerk Auth Demo</h1>
        <p className="text-sm text-muted-foreground">Create your account</p>
      </div>

      <SignUp
        appearance={{
          elements: {
            rootBox: "w-full",
            cardBox: "w-full shadow-lg",
            card: "w-full rounded-xl border bg-card shadow-none",
            headerTitle: "text-xl font-semibold text-foreground",
            headerSubtitle: "text-sm text-muted-foreground",
            socialButtonsBlockButton:
              "border bg-background text-foreground hover:bg-accent transition-colors rounded-lg",
            socialButtonsBlockButtonText: "font-medium text-sm",
            dividerLine: "bg-border",
            dividerText: "text-muted-foreground text-xs",
            formFieldLabel: "text-sm font-medium text-foreground",
            formFieldInput:
              "rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring",
            formButtonPrimary:
              "bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium transition-colors shadow-none",
            footerActionLink:
              "text-primary font-medium hover:underline underline-offset-4",
            footerActionText: "text-sm text-muted-foreground",
            formFieldAction: "text-primary text-sm hover:underline",
            alertText: "text-sm",
            badge: "bg-primary/10 text-primary text-xs",
            // Hide Clerk branding
            footer: "hidden",
          },
          layout: {
            socialButtonsPlacement: "top",
            socialButtonsVariant: "blockButton",
            showOptionalFields: false,
          },
        }}
      />

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
