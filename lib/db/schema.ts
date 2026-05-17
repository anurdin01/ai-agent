import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(), // We can use Google ID or UUID
  google_id: text("google_id").unique().notNull(),
  email: text("email").unique().notNull(),
  fullname: text("fullname").notNull(),
  username: text("username").unique(),
  avatar: text("avatar"),
  is_admin: integer("is_admin", { mode: "boolean" }).default(false),
  created_at: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
});

export const transactions = sqliteTable("transactions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  user_id: text("user_id").notNull().references(() => users.id),
  input_token: integer("input_token").notNull().default(0),
  transaction_type: text("transaction_type").notNull(), // e.g. "storyboard_generation", "purchase"
  created_at: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
});

// ─── Image Generator Ported Tables ──────────────────────────────────────────

export const aiImgCategories = sqliteTable('ai_img_categories', {
    id: text('id').primaryKey(),
    icon: text('icon'),
    name: text('name').notNull(),
    slug: text('slug').notNull().unique(),
    createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`)
});

export const aiImgPrompts = sqliteTable('ai_img_prompts', {
    id: text('id').primaryKey(),
    icon: text('icon'),
    name: text('name').notNull(),
    label: text('label').notNull(),
    slug: text('slug').notNull().unique(),
    params: text('params', { mode: 'json' }),
    prompt: text('prompt').notNull(),
    visibility: integer('visibility', { mode: 'boolean' }).default(true),
    isFree: integer('is_free', { mode: 'boolean' }).default(true),
    tier: text('tier'),
    categoryId: text('category_id').references(() => aiImgCategories.id),
    createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
    deletedAt: integer('delete', { mode: 'timestamp' })
});

export const aiImgAiModels = sqliteTable('ai_img_ai_models', {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    model: text('model').notNull(),
    apiKey: text('api_key'),
    apiBase: text('api_base'),
    apiVersion: text('api_version'),
    apiType: text('api_type').notNull(),
    isActive: integer('is_active', { mode: 'boolean' }).default(true),
    isSelected: integer('is_selected', { mode: 'boolean' }).default(false),
    createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`)
});

export const aiImgGeneratedImages = sqliteTable('ai_img_generated_images', {
    id: text('id').primaryKey(),
    promptId: text('prompt_id').references(() => aiImgPrompts.id, { onDelete: 'set null' }),
    aiModelId: text('ai_model_id').references(() => aiImgAiModels.id, { onDelete: 'set null' }),
    promptText: text('prompt_text').notNull(),
    imagePath: text('image_path').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
});
