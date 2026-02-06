# Ky'Orda v8 - Complete Setup Guide

## What's New in v8

### UX/UI Improvements:
1. **Welcome Page** - Cleaner design, smaller login form, new tagline "Your Guide to Organic Chemistry - Confidence to Competency"
2. **Student Names** - Captures name at signup, uses it for personalized greetings
3. **Nebula Avatar** - Beautiful multi-layer nebula effect with twinkling stars
4. **TTS Button** - Clear "Listen" label with loading indicator
5. **Feedback Button** - More visible purple button with label

### Visualizations:
6. **P-Orbital** - True dumbbell/figure-8 shape using SVG
7. **Student Stats Panel** - Students can see their own progress

### Functionality:
8. **Student Analytics** - "My Progress" button shows personal stats
9. **Feedback System** - Saves to database, viewable in admin dashboard
10. **TTS Loading State** - Shows "Loading..." while fetching audio

## Step 1: Environment Variables in Vercel

Go to your Vercel project → Settings → Environment Variables

Add these 6 variables:

```
NEXT_PUBLIC_SUPABASE_URL = https://pilurzatovowhcjpltap.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = [your anon key]
SUPABASE_SERVICE_KEY = [your service key]
ADMIN_SECRET_KEY = d8A27!2039
ANTHROPIC_API_KEY = [your Anthropic key]
OPENAI_API_KEY = [your OpenAI key]
```

**IMPORTANT**: Make sure NEXT_PUBLIC_SUPABASE_URL has `https://` (with TWO slashes!)

## Step 2: Create Feedback Table in Supabase

Go to Supabase → SQL Editor → Click "+" → Paste and run:

```sql
CREATE TABLE IF NOT EXISTS feedback (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id),
  user_email text,
  concept_id text,
  feedback text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Allow service role to insert
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role can insert feedback" ON feedback FOR INSERT TO service_role WITH CHECK (true);
CREATE POLICY "Service role can read feedback" ON feedback FOR SELECT TO service_role USING (true);
```

## Step 3: Deploy to Vercel

### Option A: Update Existing (Recommended)
1. **DELETE all files** in your GitHub repo
2. Upload ALL files from this zip
3. Vercel will auto-redeploy

### Option B: Fresh Deployment
1. Create NEW GitHub repo
2. Upload ALL files from this zip
3. In Vercel: "Add New" → "Project" → Select repo
4. Add environment variables
5. Deploy

## Step 4: Access the App

- **Student view**: https://your-app.vercel.app
- **Admin dashboard**: https://your-app.vercel.app/admin
  - Password: d8A27!2039

## Features

### For Students:
- Personalized greetings using their name
- "Listen" button with loading indicator for audio
- "My Progress" to see personal stats
- Clear feedback button

### For Admin:
- All v7 analytics (scores, confidence, help rates)
- **NEW: Feedback section** showing all student feedback
- Per-student and per-concept breakdowns

## File Structure

```
kyorda-v8/
├── pages/
│   ├── index.tsx
│   ├── admin.tsx          # Admin dashboard with feedback
│   ├── _app.tsx
│   └── api/
│       ├── chat.ts
│       ├── tts.ts
│       ├── progress.ts
│       ├── feedback.ts    # NEW: feedback endpoint
│       └── admin/analytics.ts
├── components/
│   └── KyordaApp.tsx      # Main app with all improvements
├── lib/supabase.ts
├── styles/globals.css     # Includes Cinzel font
├── package.json
└── [config files]
```

## Troubleshooting

**Blank screen?**
- Check NEXT_PUBLIC_SUPABASE_URL has `https://` (two slashes!)

**TTS shows "Loading..." forever?**
- Check OPENAI_API_KEY is set and has credits

**Feedback not saving?**
- Run the SQL above to create the feedback table

**"My Progress" shows empty?**
- Complete at least one concept first
