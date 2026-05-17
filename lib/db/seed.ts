import { db } from './index';
import { users, aiImgCategories, aiImgPrompts, aiImgAiModels } from './schema';
import { seedUsers } from './seeds/users';
import { seedCategories } from './seeds/categories';
import { seedPrompts } from './seeds/prompts';
import { seedAiModels } from './seeds/aiModels';

async function seed() {
    console.log('🌱 Starting database seeding...');

    try {
        // Clear existing data for these tables to prevent duplicates
        console.log('🧹 Clearing existing data...');
        await db.delete(aiImgPrompts).run();
        await db.delete(aiImgCategories).run();
        await db.delete(aiImgAiModels).run();

        // 1. Admin User
        console.log('📝 Seeding Admin User...');
        for (const user of seedUsers) {
            // Upsert based on email so we don't break existing login accounts
            await db.insert(users)
                .values(user)
                .onConflictDoUpdate({
                    target: users.email,
                    set: { is_admin: true }
                })
                .run();
        }
        console.log(`✅ Seeded ${seedUsers.length} admin user(s).`);

        // 2. Categories
        console.log('📝 Seeding Categories...');
        for (const category of seedCategories) {
            await db.insert(aiImgCategories).values(category).run();
        }
        console.log(`✅ Seeded ${seedCategories.length} category/categories.`);

        // 3. Prompts
        console.log('📝 Seeding Prompts...');
        for (const prompt of seedPrompts) {
            await db.insert(aiImgPrompts).values({
                ...prompt,
                params: prompt.params, // Drizzle handles JSON mode automatically here as defined in schema
            }).run();
        }
        console.log(`✅ Seeded ${seedPrompts.length} prompt(s).`);

        // 4. AI Models
        console.log('📝 Seeding AI Models...');
        for (const model of seedAiModels) {
            await db.insert(aiImgAiModels).values(model).run();
        }
        console.log(`✅ Seeded ${seedAiModels.length} AI model(s).`);

        console.log('\n🌱 Database seeding complete!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error during database seeding:', error);
        process.exit(1);
    }
}

seed();
