import { clearSessionCookie, disconnectWhoop, getSessionId } from "@/lib/whoop";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const sessionId = getSessionId(request);
  if (sessionId) await disconnectWhoop(sessionId);
  const headers = new Headers({ "Cache-Control": "no-store" });
  headers.append("Set-Cookie", clearSessionCookie());
  return Response.json({ disconnected: true }, { headers });
}
