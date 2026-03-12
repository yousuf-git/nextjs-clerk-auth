import { auth } from "@clerk/nextjs/server";

export type Role = "admin" | "user";

export async function getCurrentRole(): Promise<Role> {
  const { sessionClaims } = await auth();
  return (sessionClaims?.metadata as { role?: Role })?.role ?? "user";
}

export async function isAdmin(): Promise<boolean> {
  return (await getCurrentRole()) === "admin";
}
