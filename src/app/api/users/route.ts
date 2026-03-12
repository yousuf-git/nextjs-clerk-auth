import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

async function requireAdmin() {
  const { userId, sessionClaims } = await auth();
  if (!userId) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  const role = (sessionClaims?.metadata as { role?: string })?.role ?? "user";
  if (role !== "admin") {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { userId };
}

export async function GET(req: NextRequest) {
  const result = await requireAdmin();
  if ("error" in result && result.error) return result.error;

  const searchParams = req.nextUrl.searchParams;
  const limit = parseInt(searchParams.get("limit") ?? "10", 10);
  const offset = parseInt(searchParams.get("offset") ?? "0", 10);

  const client = await clerkClient();
  const users = await client.users.getUserList({
    limit,
    offset,
    orderBy: "-created_at",
  });

  return NextResponse.json({
    users: users.data.map((user) => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.emailAddresses[0]?.emailAddress,
      imageUrl: user.imageUrl,
      role: (user.publicMetadata as { role?: string })?.role ?? "user",
      createdAt: user.createdAt,
      lastActiveAt: user.lastActiveAt,
    })),
    totalCount: users.totalCount,
  });
}

export async function POST(req: NextRequest) {
  const result = await requireAdmin();
  if ("error" in result && result.error) return result.error;

  const { firstName, lastName, emailAddress, password, role } = await req.json();

  if (!emailAddress || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    );
  }

  const client = await clerkClient();

  try {
    const user = await client.users.createUser({
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      emailAddress: [emailAddress],
      password,
    });

    if (role && ["admin", "user"].includes(role)) {
      await client.users.updateUserMetadata(user.id, {
        publicMetadata: { role },
      });
    }

    return NextResponse.json({ success: true, userId: user.id });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to create user";
    return NextResponse.json({ error: message }, { status: 422 });
  }
}

export async function PATCH(req: NextRequest) {
  const result = await requireAdmin();
  if ("error" in result && result.error) return result.error;

  const { userId, firstName, lastName } = await req.json();

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const client = await clerkClient();

  try {
    await client.users.updateUser(userId, {
      firstName: firstName ?? undefined,
      lastName: lastName ?? undefined,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to update user";
    return NextResponse.json({ error: message }, { status: 422 });
  }
}

export async function DELETE(req: NextRequest) {
  const adminResult = await requireAdmin();
  if ("error" in adminResult && adminResult.error) return adminResult.error;

  const { userId } = await req.json();

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  if (userId === adminResult.userId) {
    return NextResponse.json(
      { error: "Cannot delete your own account" },
      { status: 400 }
    );
  }

  const client = await clerkClient();

  try {
    await client.users.deleteUser(userId);
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to delete user";
    return NextResponse.json({ error: message }, { status: 422 });
  }
}
