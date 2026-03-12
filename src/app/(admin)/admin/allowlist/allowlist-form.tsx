"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";

export function AllowlistForm() {
  const [identifier, setIdentifier] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!identifier) return;

    startTransition(async () => {
      try {
        const res = await fetch("/api/allowlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to add to allowlist");
        }

        toast.success(`Added ${identifier} to allowlist`);
        setIdentifier("");
        router.refresh();
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to add to allowlist"
        );
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Add to Allowlist</CardTitle>
        <CardDescription>
          Add an email address or domain (e.g., @company.com)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            placeholder="user@example.com or @domain.com"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="max-w-sm"
            required
          />
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Plus className="mr-2 h-4 w-4" />
            )}
            Add
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
