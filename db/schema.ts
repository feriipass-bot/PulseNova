import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const whoopConnections = sqliteTable("whoop_connections", {
  sessionId: text("session_id").primaryKey(),
  whoopUserId: integer("whoop_user_id"),
  firstName: text("first_name"),
  lastName: text("last_name"),
  email: text("email"),
  encryptedAccessToken: text("encrypted_access_token").notNull(),
  encryptedRefreshToken: text("encrypted_refresh_token").notNull(),
  expiresAt: integer("expires_at").notNull(),
  scopes: text("scopes").notNull(),
  connectedAt: integer("connected_at").notNull(),
  updatedAt: integer("updated_at").notNull(),
});

export const whoopOAuthStates = sqliteTable("whoop_oauth_states", {
  state: text("state").primaryKey(),
  sessionId: text("session_id").notNull(),
  expiresAt: integer("expires_at").notNull(),
});
