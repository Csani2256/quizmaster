# QuizMaster - Full-Stack Trivia Quiz App

A Next.js 16 + PostgreSQL + Drizzle ORM quiz application deployed on **Vercel** with a smart question variation system that guarantees diverse, non-repeating questions across **8 topics**.

## Features

- **8 Quiz Categories**: Geography, History, Science, Literature, Arts, Sports, Music, Technology
- **Variation Engine**: Every question tests a different skill on a different subtopic — no repeats!
- **8 Question Types**: Identification, Location, Comparison, Unique Feature, Association, Cause & Effect, Superlative, Cross-Category
- **Leaderboard**: Save your scores and compete
- **Vercel Ready**: One-click deploy with built-in database seeding

## Quick Deploy to Vercel

### Step 1: Create GitHub Repo
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/quizmaster.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click **"Add New Project"**
3. Import your GitHub repo
4. Vercel auto-detects Next.js — just click **Deploy**

### Step 3: Add Database (Vercel Postgres)
1. In Vercel Dashboard → **Storage** → **Create Database**
2. Select **Postgres** (Neon or Vercel Postgres)
3. Connect it to your project — Vercel auto-adds `DATABASE_URL`

### Step 4: Seed the Database
After first deploy, visit:
```
https://YOUR-APP.vercel.app/api/seed
```
Or run locally:
```bash
npx drizzle-kit push
npx tsx src/db/seed.ts
```

### Step 5: Done!
Your quiz app is live at `https://YOUR-APP.vercel.app`

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Set up PostgreSQL locally
createdb app_db

# 3. Copy env and set your local DB URL
cp .env.local .env
# Edit .env: DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db

# 4. Push schema and seed
npx drizzle-kit push
npx tsx src/db/seed.ts

# 5. Start dev server
npm run dev
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── categories/route.ts      # GET categories
│   │   ├── questions/route.ts       # GET varied questions (Variation Engine)
│   │   ├── score/route.ts           # POST save results
│   │   └── seed/route.ts            # POST one-click database seeding
│   ├── page.tsx                     # Main UI
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── CategoryCard.tsx
│   ├── QuizQuestion.tsx
│   └── Results.tsx
├── db/
│   ├── schema.ts                    # Drizzle schema
│   ├── index.ts                     # DB connection (Vercel compatible)
│   └── seed.ts                      # Full seed data (64 questions)
└── lib/
    └── utils.ts                     # Variation engine utilities
```

## The Variation Engine

Traditional quiz apps repeat the same question type. Our solution:

```
Category (e.g. "History")
  └── Subcategory (e.g. "World Wars", "Revolutions")
      └── Question Type (e.g. "Cause & Effect", "Location")
          └── Question (actual question)
```

**Rule**: Each (subcategory + question_type) combination is UNIQUE. A 10-question quiz pulls one question from 10 different combinations, guaranteeing zero repetition.

## Environment Variables

| Variable | Description | Where to set |
|----------|-------------|--------------|
| `DATABASE_URL` | PostgreSQL connection string | Vercel Dashboard → Settings → Environment Variables |

## Adding More Questions

Edit `src/db/seed.ts` and add questions ensuring unique `(subcategory, question_type)` pairs:

```typescript
{
  categoryId: findCat("science"),
  subcategoryId: findSub("astronomy"),     // ← unique subcategory
  questionTypeId: findType("superlative"),  // ← unique question type
  questionText: "What is the largest planet?",
  options: ["Saturn", "Jupiter", "Neptune", "Earth"],
  correctAnswer: "Jupiter",
  difficulty: 1,
  points: 10,
  explanation: "Jupiter is so large that 1,300 Earths fit inside it."
}
```

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Drizzle ORM
- PostgreSQL
- Vercel (Hosting + Postgres)

## License

MIT
