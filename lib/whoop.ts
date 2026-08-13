import { env } from "cloudflare:workers";
import { eq, lt } from "drizzle-orm";
import { getDb } from "@/db";
import { whoopConnections, whoopOAuthStates } from "@/db/schema";

const WHOOP_API = "https://api.prod.whoop.com";
const SESSION_COOKIE = "pn_whoop_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 365;
const OAUTH_STATE_TTL_MS = 10 * 60 * 1000;
const TOKEN_REFRESH_BUFFER_MS = 60 * 1000;

type WhoopConfig = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  encryptionKey: string;
};

type TokenPayload = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  scope?: string;
  token_type?: string;
};

type WhoopConnection = typeof whoopConnections.$inferSelect;

export class WhoopError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "WhoopError";
    this.status = status;
  }
}

function runtimeEnv(): Record<string, string | undefined> {
  return env as unknown as Record<string, string | undefined>;
}

export function getWhoopConfig(): WhoopConfig | null {
  const values = runtimeEnv();
  const clientId = values.WHOOP_CLIENT_ID;
  const clientSecret = values.WHOOP_CLIENT_SECRET;
  const redirectUri = values.WHOOP_REDIRECT_URI;
  const encryptionKey = values.WHOOP_TOKEN_ENCRYPTION_KEY;

  if (!clientId || !clientSecret || !redirectUri || !encryptionKey) return null;
  return { clientId, clientSecret, redirectUri, encryptionKey };
}

export function isWhoopConfigured(): boolean {
  return Boolean(getWhoopConfig());
}

function parseCookies(header: string | null): Record<string, string> {
  if (!header) return {};
  return Object.fromEntries(
    header.split(";").map((part) => {
      const index = part.indexOf("=");
      const key = index === -1 ? part : part.slice(0, index);
      const value = index === -1 ? "" : part.slice(index + 1);
      return [key.trim(), decodeURIComponent(value.trim())];
    }),
  );
}

export function getSessionId(request: Request): string | null {
  return parseCookies(request.headers.get("cookie"))[SESSION_COOKIE] || null;
}

export function createSessionId(): string {
  return crypto.randomUUID();
}

export function sessionCookie(sessionId: string): string {
  return `${SESSION_COOKIE}=${encodeURIComponent(sessionId)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_MAX_AGE}`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

function randomState(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return bytesToBase64Url(bytes);
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return Uint8Array.from(bytes).buffer;
}

async function encryptionCryptoKey(rawKey: string): Promise<CryptoKey> {
  let bytes: Uint8Array;
  try {
    bytes = base64ToBytes(rawKey);
  } catch {
    throw new WhoopError("کلید رمزگذاری ووپ معتبر نیست.", 500);
  }
  if (bytes.byteLength !== 32) {
    throw new WhoopError("کلید رمزگذاری ووپ باید دقیقاً ۳۲ بایت باشد.", 500);
  }
  return crypto.subtle.importKey("raw", toArrayBuffer(bytes), "AES-GCM", false, ["encrypt", "decrypt"]);
}

async function encryptToken(token: string, rawKey: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await encryptionCryptoKey(rawKey);
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: toArrayBuffer(iv) },
    key,
    new TextEncoder().encode(token),
  );
  return `v1.${bytesToBase64Url(iv)}.${bytesToBase64Url(new Uint8Array(encrypted))}`;
}

async function decryptToken(value: string, rawKey: string): Promise<string> {
  const [version, ivValue, encryptedValue] = value.split(".");
  if (version !== "v1" || !ivValue || !encryptedValue) {
    throw new WhoopError("توکن ذخیره‌شده معتبر نیست.", 500);
  }
  const decodeUrlBase64 = (input: string) => {
    const padded = input.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(input.length / 4) * 4, "=");
    return base64ToBytes(padded);
  };
  const key = await encryptionCryptoKey(rawKey);
  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: toArrayBuffer(decodeUrlBase64(ivValue)) },
    key,
    toArrayBuffer(decodeUrlBase64(encryptedValue)),
  );
  return new TextDecoder().decode(decrypted);
}

export async function createOAuthAuthorization(sessionId: string): Promise<string> {
  const config = getWhoopConfig();
  if (!config) throw new WhoopError("اتصال ووپ هنوز روی سرور تنظیم نشده است.", 503);

  const db = getDb();
  const now = Date.now();
  await db.delete(whoopOAuthStates).where(lt(whoopOAuthStates.expiresAt, now));
  const state = randomState();
  await db.insert(whoopOAuthStates).values({
    state,
    sessionId,
    expiresAt: now + OAUTH_STATE_TTL_MS,
  });

  const url = new URL(`${WHOOP_API}/oauth/oauth2/auth`);
  url.searchParams.set("client_id", config.clientId);
  url.searchParams.set("redirect_uri", config.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "offline read:profile read:recovery read:cycles read:sleep read:workout");
  url.searchParams.set("state", state);
  return url.toString();
}

async function requestToken(params: URLSearchParams): Promise<TokenPayload> {
  const response = await fetch(`${WHOOP_API}/oauth/oauth2/token`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });
  if (!response.ok) {
    throw new WhoopError("WHOOP مجوز دسترسی را تأیید نکرد.", 502);
  }
  const payload = (await response.json()) as Partial<TokenPayload>;
  if (!payload.access_token || !payload.refresh_token || !payload.expires_in) {
    throw new WhoopError("پاسخ توکن WHOOP ناقص بود.", 502);
  }
  return payload as TokenPayload;
}

async function whoopFetch<T>(path: string, accessToken: string): Promise<T> {
  const response = await fetch(`${WHOOP_API}${path}`, {
    headers: { Accept: "application/json", Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) {
    throw new WhoopError(response.status === 401 ? "مجوز ووپ منقضی شده است." : "دریافت اطلاعات از WHOOP انجام نشد.", response.status === 401 ? 401 : 502);
  }
  return (await response.json()) as T;
}

export async function completeOAuth(request: Request, code: string, state: string): Promise<void> {
  const config = getWhoopConfig();
  if (!config) throw new WhoopError("اتصال ووپ هنوز روی سرور تنظیم نشده است.", 503);
  const sessionId = getSessionId(request);
  if (!sessionId) throw new WhoopError("نشست اتصال پیدا نشد. دوباره تلاش کنید.", 400);

  const db = getDb();
  const rows = await db.select().from(whoopOAuthStates).where(eq(whoopOAuthStates.state, state)).limit(1);
  const savedState = rows[0];
  await db.delete(whoopOAuthStates).where(eq(whoopOAuthStates.state, state));
  if (!savedState || savedState.sessionId !== sessionId || savedState.expiresAt < Date.now()) {
    throw new WhoopError("درخواست اتصال معتبر نیست یا منقضی شده است.", 400);
  }

  const token = await requestToken(
    new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: config.redirectUri,
    }),
  );
  const profile = await whoopFetch<Record<string, unknown>>("/developer/v2/user/profile/basic", token.access_token);
  const now = Date.now();
  const record = {
    sessionId,
    whoopUserId: typeof profile.user_id === "number" ? profile.user_id : null,
    firstName: typeof profile.first_name === "string" ? profile.first_name : null,
    lastName: typeof profile.last_name === "string" ? profile.last_name : null,
    email: typeof profile.email === "string" ? profile.email : null,
    encryptedAccessToken: await encryptToken(token.access_token, config.encryptionKey),
    encryptedRefreshToken: await encryptToken(token.refresh_token, config.encryptionKey),
    expiresAt: now + token.expires_in * 1000,
    scopes: token.scope || "offline read:profile read:recovery read:cycles read:sleep read:workout",
    connectedAt: now,
    updatedAt: now,
  };
  await db.insert(whoopConnections).values(record).onConflictDoUpdate({
    target: whoopConnections.sessionId,
    set: record,
  });
}

export async function getConnection(sessionId: string): Promise<WhoopConnection | null> {
  const rows = await getDb().select().from(whoopConnections).where(eq(whoopConnections.sessionId, sessionId)).limit(1);
  return rows[0] || null;
}

async function refreshConnection(connection: WhoopConnection, config: WhoopConfig): Promise<{ connection: WhoopConnection; accessToken: string }> {
  const refreshToken = await decryptToken(connection.encryptedRefreshToken, config.encryptionKey);
  const token = await requestToken(
    new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      client_id: config.clientId,
      client_secret: config.clientSecret,
    }),
  );
  const now = Date.now();
  const updated = {
    ...connection,
    encryptedAccessToken: await encryptToken(token.access_token, config.encryptionKey),
    encryptedRefreshToken: await encryptToken(token.refresh_token, config.encryptionKey),
    expiresAt: now + token.expires_in * 1000,
    scopes: token.scope || connection.scopes,
    updatedAt: now,
  };
  await getDb().update(whoopConnections).set(updated).where(eq(whoopConnections.sessionId, connection.sessionId));
  return { connection: updated, accessToken: token.access_token };
}

async function validAccessToken(connection: WhoopConnection, config: WhoopConfig): Promise<{ connection: WhoopConnection; accessToken: string }> {
  if (connection.expiresAt > Date.now() + TOKEN_REFRESH_BUFFER_MS) {
    return { connection, accessToken: await decryptToken(connection.encryptedAccessToken, config.encryptionKey) };
  }
  return refreshConnection(connection, config);
}

type JsonRecord = Record<string, unknown>;
type WhoopCollection = { records?: JsonRecord[] };

function firstRecord(collection: WhoopCollection): JsonRecord | null {
  return Array.isArray(collection.records) ? collection.records[0] || null : null;
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" ? value as JsonRecord : {};
}

function rounded(value: unknown, digits = 0): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const power = 10 ** digits;
  return Math.round(value * power) / power;
}

export async function fetchWhoopDashboard(sessionId: string) {
  const config = getWhoopConfig();
  if (!config) throw new WhoopError("اتصال ووپ هنوز روی سرور تنظیم نشده است.", 503);
  const stored = await getConnection(sessionId);
  if (!stored) throw new WhoopError("حساب ووپ متصل نیست.", 401);
  const { connection, accessToken } = await validAccessToken(stored, config);

  const [cycleCollection, recoveryCollection, sleepCollection] = await Promise.all([
    whoopFetch<WhoopCollection>("/developer/v2/cycle?limit=1", accessToken),
    whoopFetch<WhoopCollection>("/developer/v2/recovery?limit=1", accessToken),
    whoopFetch<WhoopCollection>("/developer/v2/activity/sleep?limit=1", accessToken),
  ]);
  const cycle = firstRecord(cycleCollection);
  const recovery = firstRecord(recoveryCollection);
  const sleep = firstRecord(sleepCollection);

  let workouts: WhoopCollection = { records: [] };
  if (typeof cycle?.start === "string") {
    workouts = await whoopFetch<WhoopCollection>(`/developer/v2/activity/workout?limit=25&start=${encodeURIComponent(cycle.start)}`, accessToken);
  }
  const workoutRecords = workouts.records || [];
  const distanceMeters = workoutRecords.reduce((total, workout) => {
    const distance = asRecord(workout.score).distance_meter;
    return total + (typeof distance === "number" ? distance : 0);
  }, 0);
  const cycleScore = asRecord(cycle?.score);
  const recoveryScore = asRecord(recovery?.score);
  const sleepScore = asRecord(sleep?.score);
  const stageSummary = asRecord(sleepScore.stage_summary);
  const sleepDurationMs = [
    stageSummary.total_light_sleep_time_milli,
    stageSummary.total_slow_wave_sleep_time_milli,
    stageSummary.total_rem_sleep_time_milli,
  ].reduce<number>((total, value) => total + (typeof value === "number" ? value : 0), 0);

  return {
    provider: "whoop",
    syncedAt: new Date().toISOString(),
    profile: {
      firstName: connection.firstName,
      lastName: connection.lastName,
    },
    recovery: {
      score: rounded(recoveryScore.recovery_score),
      restingHeartRate: rounded(recoveryScore.resting_heart_rate),
      hrvMs: rounded(recoveryScore.hrv_rmssd_milli, 1),
      spo2Percentage: rounded(recoveryScore.spo2_percentage, 1),
      skinTemperatureCelsius: rounded(recoveryScore.skin_temp_celsius, 1),
    },
    sleep: {
      performancePercentage: rounded(sleepScore.sleep_performance_percentage),
      consistencyPercentage: rounded(sleepScore.sleep_consistency_percentage),
      efficiencyPercentage: rounded(sleepScore.sleep_efficiency_percentage),
      respiratoryRate: rounded(sleepScore.respiratory_rate, 1),
      durationHours: rounded(sleepDurationMs / 3_600_000, 1),
    },
    cycle: {
      strain: rounded(cycleScore.strain, 1),
      caloriesKcal: rounded(typeof cycleScore.kilojoule === "number" ? cycleScore.kilojoule / 4.184 : null),
      averageHeartRate: rounded(cycleScore.average_heart_rate),
      maxHeartRate: rounded(cycleScore.max_heart_rate),
      start: cycle?.start || null,
    },
    activity: {
      steps: null,
      stepsAvailability: "WHOOP_PUBLIC_API_UNAVAILABLE",
      workoutCount: workoutRecords.length,
      workoutDistanceKm: rounded(distanceMeters / 1000, 1),
    },
  };
}

export async function disconnectWhoop(sessionId: string): Promise<void> {
  const config = getWhoopConfig();
  const connection = await getConnection(sessionId);
  if (!connection) return;

  if (config) {
    try {
      const accessToken = await decryptToken(connection.encryptedAccessToken, config.encryptionKey);
      await fetch(`${WHOOP_API}/oauth/oauth2/revoke`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          token: accessToken,
          client_id: config.clientId,
          client_secret: config.clientSecret,
        }),
      });
    } catch {
      // Local deletion is still completed if WHOOP's revoke endpoint is unavailable.
    }
  }
  await getDb().delete(whoopConnections).where(eq(whoopConnections.sessionId, sessionId));
}
