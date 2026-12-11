PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_enabled_forms` (
	`form` text PRIMARY KEY NOT NULL,
	`enabled` integer DEFAULT true NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_enabled_forms`("form", "enabled") SELECT "form", "enabled" FROM `enabled_forms`;--> statement-breakpoint
DROP TABLE `enabled_forms`;--> statement-breakpoint
ALTER TABLE `__new_enabled_forms` RENAME TO `enabled_forms`;--> statement-breakpoint
PRAGMA foreign_keys=ON;