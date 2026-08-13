import { getConnection, getSessionId, isWhoopConfigured } from "@/lib/whoop";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const configured = isWhoopConfigured();
  if (!configured) {
    return Response.json({ configured: false, connected: false, provider: null }, { headers: { "Cache-Control": "no-store" } });
  }
  const sessionId = getSessionId(request);
  try {
    const connection = sessionId ? await getConnection(sessionId) : null;
    return Response.json({
      configured,
      connected: Boolean(connection),
      provider: connection ? "whoop" : null,
      profile: connection ? { firstName: connection.firstName, lastName: connection.lastName } : null,
      connectedAt: connection ? new Date(connection.connectedAt).toISOString() : null,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ configured, connected: false, error: "وضعیت اتصال در دسترس نیست." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
