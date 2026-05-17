import { Hono } from "hono";
import { handle } from "hono/vercel";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { db } from "@/lib/db";
import { users, transactions } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import categoriesRouter from "./routers/categories";
import promptsRouter from "./routers/prompts";
import aiModelsRouter from "./routers/aiModels";
import generateApp from "./routers/generate";
import { authMiddleware } from "./middleware/auth";

export const runtime = "nodejs";

const app = new Hono().basePath("/api");

// Middleware
app.use("*", logger());
app.use("*", cors());

// Healthcheck
app.get("/health", (c) => {
  return c.json({ status: "ok", message: "Sorarupa API is running!" });
});

// Example Users Route
const usersApp = new Hono()
  .get("/me", authMiddleware, async (c) => {
    const decoded = c.get("user");
    if (!decoded || !decoded.uid) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    const user = await db.select().from(users).where(eq(users.google_id, decoded.uid)).get();
    if (!user) {
      return c.json({ error: "User not found in database" }, 404);
    }
    return c.json(user);
  })
  .get("/", async (c) => {
    const allUsers = await db.select().from(users);
    return c.json(allUsers);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    // Simple validation (you should use Zod in production)
    if (!body.google_id || !body.email || !body.fullname) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    
    // In a real app, generate a unique id for the user, here we use google_id for simplicity as primary key for now
    const newUser = await db.insert(users).values({
      id: body.google_id,
      google_id: body.google_id,
      email: body.email,
      fullname: body.fullname,
      username: body.username || null,
      avatar: body.avatar || null,
    }).returning();
    
    return c.json(newUser[0], 201);
  });

// Example Transactions Route
const transactionsApp = new Hono()
  .get("/", async (c) => {
    const allTransactions = await db.select().from(transactions);
    return c.json(allTransactions);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    if (!body.user_id || !body.transaction_type) {
      return c.json({ error: "Missing required fields" }, 400);
    }
    
    const newTransaction = await db.insert(transactions).values({
      user_id: body.user_id,
      input_token: body.input_token || 0,
      transaction_type: body.transaction_type,
    }).returning();
    
    return c.json(newTransaction[0], 201);
  });

app.route("/users", usersApp);
app.route("/transactions", transactionsApp);

// Image Generator Routes
app.route("/categories", categoriesRouter);
app.route("/prompts", promptsRouter);
app.route("/ai-models", aiModelsRouter);
app.route("/generate", generateApp);

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
export const PATCH = handle(app);
