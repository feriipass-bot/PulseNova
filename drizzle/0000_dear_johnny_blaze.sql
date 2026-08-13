CREATE TABLE `whoop_connections` (
	`session_id` text PRIMARY KEY NOT NULL,
	`whoop_user_id` integer,
	`first_name` text,
	`last_name` text,
	`email` text,
	`encrypted_access_token` text NOT NULL,
	`encrypted_refresh_token` text NOT NULL,
	`expires_at` integer NOT NULL,
	`scopes` text NOT NULL,
	`connected_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `whoop_oauth_states` (
	`state` text PRIMARY KEY NOT NULL,
	`session_id` text NOT NULL,
	`expires_at` integer NOT NULL
);
