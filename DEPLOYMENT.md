# FluentSeries Deployment Guide

## Environment Variables

Your app needs `OPENAI_API_KEY` to call the OpenAI API. Never commit this to Git.

---

## Option 1: Vercel (Recommended for this stack)

### 1. Create a Vercel Project
- Go to [vercel.com](https://vercel.com)
- Sign in with GitHub/GitLab/Bitbucket
- Click **Add New** → **Project**
- Import your FluentSeries repository

### 2. Add Environment Variables
After importing, Vercel shows a **Project Settings** step:

1. Click **Environment Variables**
2. Add a new variable:
   - **Name:** `OPENAI_API_KEY`
   - **Value:** `sk-...` (your actual OpenAI key)
   - **Environments:** Select `Production`, `Preview`, and `Development`
3. Click **Save**
4. Click **Deploy**

Vercel will automatically:
- Install dependencies (`npm install`)
- Build the project (`npm run build`)
- Deploy serverless functions in `/api/` folder
- Make `/api/ai-scene.js` available at `https://your-domain.vercel.app/api/ai-scene`

### 3. Update Frontend for Your Domain
After deployment, update `src/pages/LearnScene.jsx`:

Change:
```javascript
const res = await fetch("/api/ai-scene", {
```

To (only if testing locally differs from production):
```javascript
const baseUrl = process.env.NODE_ENV === 'production' 
  ? 'https://your-domain.vercel.app' 
  : '';
const res = await fetch(baseUrl + "/api/ai-scene", {
```

---

## Option 2: Netlify

### 1. Create a Netlify Project
- Go to [netlify.com](https://netlify.com)
- Sign in with GitHub/GitLab/Bitbucket
- Click **Add New Site** → **Import an existing project**
- Select your repository

### 2. Configure Build Settings
Netlify should auto-detect:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Functions directory:** `api`

If not, set them manually in **Site Settings** → **Build & deploy**.

### 3. Add Environment Variables
1. Go to **Site Settings** → **Build & deploy** → **Environment**
2. Click **Edit variables**
3. Add:
   - **Key:** `OPENAI_API_KEY`
   - **Value:** `sk-...` (your actual OpenAI key)
4. Click **Save**
5. Trigger a new deployment (push to main branch or click **Trigger deploy**)

Netlify will:
- Convert `/api/` folder functions to serverless functions
- Make them available at `https://your-domain.netlify.app/.netlify/functions/ai-scene`

### 4. Update Frontend for Netlify
In `src/pages/LearnScene.jsx`, change:

```javascript
const res = await fetch("/api/ai-scene", {
```

To:

```javascript
const endpoint = process.env.NODE_ENV === 'production'
  ? '/.netlify/functions/ai-scene'
  : '/api/ai-scene';
const res = await fetch(endpoint, {
```

---

## Option 3: Local Development with `.env` File

If you want to test locally without setting shell env vars every time:

### 1. Install `dotenv` (optional, for convenience)
```bash
npm install -D dotenv
```

### 2. Create `.env.local` (DO NOT COMMIT)
```
OPENAI_API_KEY=sk-...
```

Add to `.gitignore`:
```
.env.local
.env.*.local
```

### 3. Load in Your Script
Update `scripts/test_prompt.js`:

```javascript
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
// rest of script...
```

### 4. Run Tests
```bash
npm run test:prompt
```

---

## Quick Checklist

- [ ] Get OpenAI API key from [platform.openai.com](https://platform.openai.com/account/api-keys)
- [ ] Choose Vercel or Netlify
- [ ] Create project on platform
- [ ] Add `OPENAI_API_KEY` as environment variable
- [ ] Deploy
- [ ] Test `/learn/scene` page in browser
- [ ] Copy your live domain (e.g., `https://fluentseries.vercel.app`)

---

## Troubleshooting

**Error: "OPENAI_API_KEY not configured on server"**
- Check that the env variable is set in your deployment platform
- Redeploy after adding the variable
- Check Vercel/Netlify logs for errors

**Error: "Method Not Allowed" or 404 on `/api/ai-scene`**
- Vercel: Ensure `api/ai-scene.js` exists in root
- Netlify: Ensure `api/` folder is in root and functions are enabled

**JSON parse failures**
- Server will attempt a repair pass automatically
- If still failing, check the raw model output in browser DevTools
- Review the system prompt in `api/ai-scene.js`

---

## Next Steps

After deployment:
1. Test the `/learn/scene` page with live API
2. Add Login/Signup with Supabase
3. Build Dashboard with progress tracking
4. Add more series/movies and scenes

