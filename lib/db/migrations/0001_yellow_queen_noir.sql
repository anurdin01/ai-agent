CREATE TABLE `ai_img_ai_models` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`model` text NOT NULL,
	`api_key` text,
	`api_base` text,
	`api_version` text,
	`api_type` text NOT NULL,
	`is_active` integer DEFAULT true,
	`is_selected` integer DEFAULT false,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`updated_at` integer DEFAULT (strftime('%s', 'now'))
);
--> statement-breakpoint
CREATE TABLE `ai_img_categories` (
	`id` text PRIMARY KEY NOT NULL,
	`icon` text,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`updated_at` integer DEFAULT (strftime('%s', 'now'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ai_img_categories_slug_unique` ON `ai_img_categories` (`slug`);--> statement-breakpoint
CREATE TABLE `ai_img_generated_images` (
	`id` text PRIMARY KEY NOT NULL,
	`prompt_id` text,
	`ai_model_id` text,
	`prompt_text` text NOT NULL,
	`image_path` text NOT NULL,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	FOREIGN KEY (`prompt_id`) REFERENCES `ai_img_prompts`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`ai_model_id`) REFERENCES `ai_img_ai_models`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE TABLE `ai_img_prompts` (
	`id` text PRIMARY KEY NOT NULL,
	`icon` text,
	`name` text NOT NULL,
	`label` text NOT NULL,
	`slug` text NOT NULL,
	`params` text,
	`prompt` text NOT NULL,
	`visibility` integer DEFAULT true,
	`is_free` integer DEFAULT true,
	`tier` text,
	`category_id` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`updated_at` integer DEFAULT (strftime('%s', 'now')),
	`delete` integer,
	FOREIGN KEY (`category_id`) REFERENCES `ai_img_categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `ai_img_prompts_slug_unique` ON `ai_img_prompts` (`slug`);