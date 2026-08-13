import { createOAuthAuthorization, createSessionId, getSessionId, sessionCookie, WhoopError } from "@/lib/whoop";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const sessionId = getSessionId(request) || createSessionId();
    const authorizationUrl = await createOAuthAuthorization(sessionId);
    const headers = new Headers({ "Cache-Control": "no-store" });
    headers.append("Set-Cookie", sessionCookie(sessionId));
    return Response.json({ authorizationUrl }, { headers });
  } catch (error) {
    const status = error instanceof WhoopError ? error.status : 500;
    const message = error instanceof WhoopError ? error.message : "شروع اتصال ووپ انجام نشد.";
    return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
  }
}
