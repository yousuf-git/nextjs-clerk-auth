import { clerkClient } from "@clerk/nextjs/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ListChecks } from "lucide-react";
import { AllowlistForm } from "./allowlist-form";

export default async function AllowlistPage() {
  const client = await clerkClient();

  let allowlistEntries: Awaited<
    ReturnType<typeof client.allowlistIdentifiers.getAllowlistIdentifierList>
  >["data"] = [];
  let error = "";

  try {
    const response =
      await client.allowlistIdentifiers.getAllowlistIdentifierList();
    allowlistEntries = response.data;
  } catch (e) {
    error =
      e instanceof Error
        ? e.message
        : "Allowlist may not be enabled for this instance.";
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Email Allowlist
        </h1>
        <p className="text-muted-foreground">
          Restrict sign-ups to specific email addresses or domains
        </p>
      </div>

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12">
            <ListChecks className="h-12 w-12 text-muted-foreground" />
            <div className="text-center">
              <p className="font-medium">Allowlist Not Available</p>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                {error} Enable the allowlist in your Clerk Dashboard under
                &quot;Restrictions&quot; to use this feature.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <AllowlistForm />

          <Card>
            <CardHeader>
              <CardTitle>Current Allowlist</CardTitle>
              <CardDescription>
                {allowlistEntries.length} entries
              </CardDescription>
            </CardHeader>
            <CardContent>
              {allowlistEntries.length === 0 ? (
                <div className="flex flex-col items-center gap-4 py-12">
                  <ListChecks className="h-12 w-12 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    No allowlist entries yet
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Identifier</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allowlistEntries.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell className="font-medium">
                          {entry.identifier}
                        </TableCell>
                        <TableCell className="capitalize text-muted-foreground">
                          {entry.identifierType}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(entry.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
