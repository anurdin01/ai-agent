import { Hono } from 'hono';
import { db } from '@/lib/db';
import { aiImgCategories } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { authMiddleware, adminAuthMiddleware } from '../middleware/auth';

const categoriesRouter = new Hono();

// ─── Public ─────────────────────────────────────────────────────────────────

categoriesRouter.get('/', async (c) => {
    return c.json(db.select().from(aiImgCategories).all());
});

categoriesRouter.get('/:slug', async (c) => {
    const item = db.select().from(aiImgCategories).where(eq(aiImgCategories.slug, c.req.param('slug'))).get();
    return item ? c.json(item) : c.notFound();
});

// ─── Protected (Admin) ───────────────────────────────────────────────────────

categoriesRouter.post('/', adminAuthMiddleware, async (c) => {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    db.insert(aiImgCategories).values({ id, ...body }).run();
    return c.json({ message: 'Category created', id }, 201);
});

categoriesRouter.get('/:id', adminAuthMiddleware, async (c) => {
    const item = db.select().from(aiImgCategories).where(eq(aiImgCategories.id, c.req.param('id'))).get();
    return item ? c.json(item) : c.notFound();
});

categoriesRouter.put('/:id', adminAuthMiddleware, async (c) => {
    const body = await c.req.json();
    db.update(aiImgCategories).set(body).where(eq(aiImgCategories.id, c.req.param('id'))).run();
    return c.json({ message: 'Category updated' });
});

categoriesRouter.delete('/:id', adminAuthMiddleware, async (c) => {
    db.delete(aiImgCategories).where(eq(aiImgCategories.id, c.req.param('id'))).run();
    return c.json({ message: 'Category deleted' });
});

export default categoriesRouter;
