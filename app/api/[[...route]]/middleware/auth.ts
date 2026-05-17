import { createMiddleware } from 'hono/factory';
import { adminAuth } from '@/lib/firebase-admin';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export const authMiddleware = createMiddleware(async (c, next) => {
    // If the admin SDK is not properly initialized, we can't verify tokens.
    // For local development without service account, we might bypass or reject.
    // Here we reject to ensure security.
    if (!adminAuth) {
        return c.json({ error: 'Server authentication is not configured properly.' }, 500);
    }

    const authHeader = c.req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return c.json({ error: 'Unauthorized: No token provided' }, 401);
    }

    const token = authHeader.split('Bearer ')[1];

    try {
        const decodedToken = await adminAuth.verifyIdToken(token);
        c.set('user', decodedToken); // Store user context
        await next();
    } catch (error) {
        console.error('Error verifying Firebase ID token:', error);
        return c.json({ error: 'Unauthorized: Invalid token' }, 401);
    }
});

export const adminAuthMiddleware = createMiddleware(async (c, next) => {
    await authMiddleware(c, async () => {
        const decodedToken = c.get('user');
        if (!decodedToken) {
            return c.json({ error: 'Unauthorized' }, 401);
        }

        const user = await db.select().from(users).where(eq(users.google_id, decodedToken.uid)).get();
        if (!user || !user.is_admin) {
            return c.json({ error: 'Forbidden: Admin access required' }, 403);
        }

        await next();
    });
});
