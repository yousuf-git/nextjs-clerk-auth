import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId, sessionClaims } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const role =
    (sessionClaims?.metadata as { role?: string })?.role ?? "user";
  if (role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { identifier } = await req.json();

  if (!identifier) {
    return NextResponse.json(
      { error: "Identifier is required" },
      { status: 400 }
    );
  }

  try {
    const client = await clerkClient();
    const entry =
      await client.allowlistIdentifiers.createAllowlistIdentifier({
        identifier,
        notify: false,
      });
    return NextResponse.json({ success: true, entry });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to add to allowlist",
      },
      { status: 500 }
    );
  }
}
