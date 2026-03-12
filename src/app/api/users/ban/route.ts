import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId: currentUserId, sessionClaims } = await auth();

  if (!currentUserId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const role = (sessionClaims?.metadata as { role?: string })?.role ?? "user";
  if (role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { userId, action } = await req.json();

  if (!userId || !["ban", "unban"].includes(action)) {
    return NextResponse.json(
      { error: "Invalid userId or action" },
      { status: 400 }
    );
  }

  if (userId === currentUserId) {
    return NextResponse.json(
      { error: "Cannot ban your own account" },
      { status: 400 }
    );
  }

  const client = await clerkClient();

  try {
    if (action === "ban") {
      await client.users.banUser(userId);
    } else {
      await client.users.unbanUser(userId);
    }
    return NextResponse.json({ success: true, action });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : `Failed to ${action} user`;
    return NextResponse.json({ error: message }, { status: 422 });
  }
}
