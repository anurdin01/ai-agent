# Sorarupa — Storyboard Agent

Sorarupa is a modern, AI-powered agentic web application designed for dynamic storyboarding and project planning. It features an integrated agent experience utilizing Firebase Authentication for secure access and a robust local/serverless SQLite database managed by Drizzle ORM.

## Features
- **AI Storyboarding**: Turn any song or concept into a shot-by-shot music video plan.
- **Agent Dashboard**: A dynamic, visually striking dashboard to interact with the Sorarupa Agent.
- **Secure Authentication**: Built-in Google Login flow securely managed via Firebase Auth.
- **Robust Local Database**: High-performance local SQLite database (`sorarupa.db`) synchronized with Drizzle ORM.
- **High Performance API**: Integrated Hono framework on Next.js App Router for blazing-fast data fetching.

---

## Technical Requirements

Before setting up the project, ensure you have the following installed on your system:
- **Node.js**: v18.x or later (v20+ recommended)
- **NPM**: v9.x or later
- **Git**: Version control

### Core Technology Stack
- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19, Tailwind CSS v4, base-ui
- **Authentication**: Firebase Client SDK
- **Database**: SQLite (`better-sqlite3`)
- **ORM**: Drizzle ORM
- **API Framework**: Hono

---

## Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/sorarupa.git
cd sorarupa
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory. You will need your Firebase configuration keys to enable Google login.
```env
# Database
DATABASE_URL="sorarupa.db"

# Firebase Client SDK Configuration
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-project-id.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-project-id.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="your-measurement-id"
```

### 4. Database Initialization
Run the convenient Drizzle commands defined in your `package.json` to generate and apply your database schema:
```bash
# Generate SQL migration files
npm run db:generate

# Push migrations directly to your sorarupa.db file
npm run db:push
```

### 5. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

> **Note**: To view and edit your local database tables visually, run `npm run db:studio` and open the provided localhost link.

---

## Deployment

You can deploy Sorarupa to a Virtual Private Server (VPS) using standard Node.js process managers or containerization.

### Option A: PM2 (Process Manager)

PM2 allows you to keep the Next.js application alive forever, reload it without downtime, and manage logs easily.

1. Install PM2 globally:
   ```bash
   npm install -g pm2
   ```
2. Build the production application:
   ```bash
   npm run build
   ```
3. Start the application with PM2:
   ```bash
   pm2 start npm --name "sorarupa-app" -- start
   ```
4. Save the PM2 list to ensure it restarts on server reboot:
   ```bash
   pm2 save
   pm2 startup
   ```

### Option B: Docker

You can containerize the Sorarupa application for isolated deployment.

1. Ensure you have Docker and Docker Compose installed.
2. Build your Next.js image using standard Dockerfile best practices:
   ```bash
   docker build -t sorarupa-app .
   ```
3. Run the container, ensuring you map the volume so your SQLite database persists:
   ```bash
   docker run -p 3000:3000 -v $(pwd)/sorarupa.db:/app/sorarupa.db -d sorarupa-app
   ```

*(Note: When using Docker with SQLite, ensure your volume mounting maps correctly so that the database file is not wiped out on container restarts).*
