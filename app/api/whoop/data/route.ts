import { fetchWhoopDashboard, getSessionId, WhoopError } from "@/lib/whoop";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const sessionId = getSessionId(request);
  if (!sessionId) return Response.json({ error: "حساب ووپ متصل نیست." }, { status: 401 });
  try {
    return Response.json(await fetchWhoopDashboard(sessionId), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status = error instanceof WhoopError ? error.status : 500;
    const message = error instanceof WhoopError ? error.message : "دریافت داده‌های ووپ انجام نشد.";
    return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
  }
}
