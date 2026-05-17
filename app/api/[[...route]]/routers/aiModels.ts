import { Hono } from 'hono';
import { db } from '@/lib/db';
import { aiImgAiModels } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { authMiddleware, adminAuthMiddleware } from '../middleware/auth';
import { GoogleGenAI } from '@google/genai';

const aiModelsRouter = new Hono();

// All AI model routes are protected
aiModelsRouter.use('*', adminAuthMiddleware);

// ─── Routes ──────────────────────────────────────────────────────────────────

aiModelsRouter.get('/', async (c) => {
    return c.json(db.select().from(aiImgAiModels).all());
});

aiModelsRouter.get('/selected', async (c) => {
    const selected = db.select().from(aiImgAiModels).where(eq(aiImgAiModels.isSelected, true)).get();
    return c.json(selected || null);
});

aiModelsRouter.get('/:id/available', async (c) => {
    const id = c.req.param('id');
    const modelConfig = db.select().from(aiImgAiModels).where(eq(aiImgAiModels.id, id)).get();

    if (!modelConfig) {
        return c.json({ error: 'AI Model configuration not found' }, 404);
    }

    if (modelConfig.apiType !== 'gemini') {
        return c.json({ error: 'Available models check is only supported for Gemini models currently' }, 400);
    }

    if (!modelConfig.apiKey) {
        return c.json({ error: 'API key is missing for this model' }, 400);
    }

    try {
        const ai = new GoogleGenAI({ apiKey: modelConfig.apiKey });
        const modelsPager = await ai.models.list();
        const modelsResult = modelsPager.page || [];

        const availableModels = modelsResult.map((m: any) => ({
            name: m.name,
            displayName: m.displayName,
            description: m.description,
            supportedActions: m.supportedActions
        })).filter((m: any) =>
            (m.name?.toLowerCase().includes('imagen')) ||
            (m.supportedActions?.includes('generateImages'))
        );

        return c.json(availableModels);
    } catch (err: any) {
        console.error('Error fetching available models:', err.message);
        return c.json({ error: 'Failed to fetch available models', details: err.message }, 500);
    }
});

aiModelsRouter.post('/', async (c) => {
    const body = await c.req.json();
    const id = crypto.randomUUID();
    db.insert(aiImgAiModels).values({ id, ...body }).run();
    return c.json({ message: 'AI Model created', id }, 201);
});

aiModelsRouter.post('/select/:id', async (c) => {
    const id = c.req.param('id');
    db.update(aiImgAiModels).set({ isSelected: false }).run();
    db.update(aiImgAiModels).set({ isSelected: true }).where(eq(aiImgAiModels.id, id)).run();
    return c.json({ message: 'AI Model selected' });
});

aiModelsRouter.get('/:id', async (c) => {
    const item = db.select().from(aiImgAiModels).where(eq(aiImgAiModels.id, c.req.param('id'))).get();
    return item ? c.json(item) : c.notFound();
});

aiModelsRouter.put('/:id', async (c) => {
    const body = await c.req.json();
    db.update(aiImgAiModels).set(body).where(eq(aiImgAiModels.id, c.req.param('id'))).run();
    return c.json({ message: 'AI Model updated' });
});

aiModelsRouter.delete('/:id', async (c) => {
    db.delete(aiImgAiModels).where(eq(aiImgAiModels.id, c.req.param('id'))).run();
    return c.json({ message: 'AI Model deleted' });
});

export default aiModelsRouter;
