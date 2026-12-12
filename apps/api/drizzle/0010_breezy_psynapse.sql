ALTER TABLE `guestbook_reports` ADD `created_at` integer DEFAULT (unixepoch()) NOT NULL;--> statement-breakpoint
ALTER TABLE `message` ADD `created_at` integer DEFAULT (unixepoch()) NOT NULL;