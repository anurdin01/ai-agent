import { Hono } from 'hono';
import { db } from '@/lib/db';
import { aiImgPrompts, aiImgCategories } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { authMiddleware, adminAuthMiddleware } from '../middleware/auth';

const promptsRouter = new Hono();

// ─── Public ─────────────────────────────────────────────────────────────────

promptsRouter.get('/', async (c) => {
    return c.json(db.select().from(aiImgPrompts).where(eq(aiImgPrompts.visibility, true)).all());
});

// Returns all categories with their visible prompts nested
promptsRouter.get('/grouped', async (c) => {
    const allCategories = db.select().from(aiImgCategories).all();
    const allPrompts = db.select().from(aiImgPrompts).where(eq(aiImgPrompts.visibility, true)).all();

    const grouped = allCategories.map((cat) => ({
        ...cat,
        prompts: allPrompts.filter((p) => p.categoryId === cat.id),
    }));

    return c.json(grouped);
});

promptsRouter.get('/:slug', async (c) => {
    const item = db.select().from(aiImgPrompts)
        .where(and(
            eq(aiImgPrompts.slug, c.req.param('slug')),
            eq(aiImgPrompts.visibility, true)
        )).get();
    return item ? c.json(item) : c.notFound();
});

// ─── Protected (Admin) ───────────────────────────────────────────────────────

promptsRouter.get('/admin/all', adminAuthMiddleware, async (c) => {
    return c.json(db.select().from(aiImgPrompts).all());
});

promptsRouter.post('/', adminAuthMiddleware, async (c) => {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    db.insert(aiImgPrompts).values({ id, ...body }).run();
    return c.json({ message: 'Prompt created', id }, 201);
});

promptsRouter.get('/admin/:id', adminAuthMiddleware, async (c) => {
    const item = db.select().from(aiImgPrompts).where(eq(aiImgPrompts.id, c.req.param('id'))).get();
    return item ? c.json(item) : c.notFound();
});

promptsRouter.put('/:id', adminAuthMiddleware, async (c) => {
    const body = await c.req.json();
    db.update(aiImgPrompts).set(body).where(eq(aiImgPrompts.id, c.req.param('id'))).run();
    return c.json({ message: 'Prompt updated' });
});

promptsRouter.delete('/:id', adminAuthMiddleware, async (c) => {
    db.delete(aiImgPrompts).where(eq(aiImgPrompts.id, c.req.param('id'))).run();
    return c.json({ message: 'Prompt deleted' });
});

export default promptsRouter;
