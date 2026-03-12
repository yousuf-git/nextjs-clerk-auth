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
import { MonitorSmartphone } from "lucide-react";

export default async function SessionsPage() {
  const client = await clerkClient();

  // Fetch all users first, then get active sessions per user
  const usersResponse = await client.users.getUserList({ limit: 100 });
  const users = usersResponse.data;

  const allSessions = (
    await Promise.all(
      users.map((u) =>
        client.sessions
          .getSessionList({ userId: u.id, status: "active", limit: 10 })
          .then((res) => res.data)
      )
    )
  ).flat();

  const userMap = new Map(users.map((u) => [u.id, u]));
  const sessions = { data: allSessions, totalCount: allSessions.length };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Active Sessions</h1>
        <p className="text-muted-foreground">
          Monitor all currently active user sessions
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sessions</CardTitle>
          <CardDescription>
            {sessions.totalCount} active sessions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {sessions.data.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-12">
              <MonitorSmartphone className="h-12 w-12 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No active sessions
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Session ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead>Expires</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.data.map((session) => {
                  const user = userMap.get(session.userId);
                  return (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium">
                            {user?.firstName} {user?.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {user?.emailAddresses[0]?.emailAddress}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {session.id.slice(0, 20)}...
                      </TableCell>
                      <TableCell>
                        <Badge variant="default" className="capitalize">
                          {session.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(session.lastActiveAt).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(session.expireAt).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
