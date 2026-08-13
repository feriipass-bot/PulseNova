import { completeOAuth } from "@/lib/whoop";

export const dynamic = "force-dynamic";

function redirectWith(request: Request, key: string, value: string) {
  const url = new URL("/", request.url);
  url.searchParams.set(key, value);
  return Response.redirect(url, 302);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const denied = url.searchParams.get("error");
  if (denied) return redirectWith(request, "whoop_error", "access_denied");
  if (!code || !state) return redirectWith(request, "whoop_error", "invalid_callback");

  try {
    await completeOAuth(request, code, state);
    return redirectWith(request, "connected", "whoop");
  } catch {
    return redirectWith(request, "whoop_error", "connection_failed");
  }
}
