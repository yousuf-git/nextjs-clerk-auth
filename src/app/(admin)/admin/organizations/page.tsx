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
import { Badge } from "@/components/ui/badge";
import { Building2 } from "lucide-react";

export default async function OrganizationsPage() {
  const client = await clerkClient();

  let organizations: Awaited<
    ReturnType<typeof client.organizations.getOrganizationList>
  >["data"] = [];
  let totalCount = 0;
  let error = "";

  try {
    const response = await client.organizations.getOrganizationList({
      limit: 50,
    });
    organizations = response.data;
    totalCount = response.totalCount;
  } catch (e) {
    error =
      e instanceof Error
        ? e.message
        : "Failed to load organizations. Organizations may not be enabled.";
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Organizations</h1>
        <p className="text-muted-foreground">
          Manage organizations and their members
        </p>
      </div>

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-4 py-12">
            <Building2 className="h-12 w-12 text-muted-foreground" />
            <div className="text-center">
              <p className="font-medium">Organizations Not Available</p>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                {error}. Enable organizations in your Clerk Dashboard under
                &quot;Organization Settings&quot; to use this feature.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>All Organizations</CardTitle>
            <CardDescription>{totalCount} total organizations</CardDescription>
          </CardHeader>
          <CardContent>
            {organizations.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-12">
                <Building2 className="h-12 w-12 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  No organizations created yet
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead>Members</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {organizations.map((org) => (
                    <TableRow key={org.id}>
                      <TableCell className="font-medium">{org.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{org.slug}</Badge>
                      </TableCell>
                      <TableCell>{org.membersCount}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(org.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
