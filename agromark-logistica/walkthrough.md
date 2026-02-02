# Agromark Logistics App - Walkthrough

## Project Location
The project has been scaffolded at:
`C:\Users\mario\.gemini\antigravity\brain\c6b927bd-61f1-4b73-8412-f8af1ac4c51b\agromark-logistica`

## Directory Structure
- **client/**: frontend React application.
- **server/**: backend Node.js API.
- **supabase_schema.sql**: Database definitions.

## How to Run

### 1. Database Setup
1. Create a project in [Supabase](https://supabase.com).
2. Go to the SQL Editor and run the contents of `supabase_schema.sql`.
3. Get your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.

### 2. Backend (Server)
```bash
cd agromark-logistica/server
npm install
# Create a .env file with PORT=3000
npm run dev
```

### 3. Frontend (Client)
```bash
cd agromark-logistica/client
npm install
# Create .env.local with:
# VITE_SUPABASE_URL=your_url
# VITE_SUPABASE_ANON_KEY=your_key
npm run dev
```

The app will be available at imports `http://localhost:5173`.
