import { auth } from "@/auth";
import type { Session } from "next-auth";
import { NextResponse } from "next/server";

export async function getWebmasterSession(): Promise<Session | null> {
  const session = await auth();
  if (!session?.user || session.user.role !== "webmaster") {
    return null;
  }
  return session;
}

export async function requireWebmaster(): Promise<
  { session: Session; error: null } | { session: null; error: NextResponse }
> {
  const session = await getWebmasterSession();
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { session, error: null };
}
