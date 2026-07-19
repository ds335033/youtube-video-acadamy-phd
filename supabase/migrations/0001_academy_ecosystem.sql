-- Phase 1: Database Architecture for AI YouTube Video Development Academy PhD International

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Courses Table
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    difficulty_level TEXT,
    estimated_completion_time TEXT,
    course_artwork_url TEXT,
    price_value DECIMAL(10, 2) DEFAULT 3500.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Modules Table (Lessons inside a course)
CREATE TABLE IF NOT EXISTS public.modules (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    video_url TEXT,
    order_index INTEGER NOT NULL,
    is_interactive_lab BOOLEAN DEFAULT false,
    content_markdown TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. User Progress Table (Gamification)
CREATE TABLE IF NOT EXISTS public.user_progress (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    module_id UUID REFERENCES public.modules(id) ON DELETE CASCADE,
    status TEXT DEFAULT 'in_progress', -- 'in_progress', 'completed'
    score INTEGER DEFAULT 0,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, module_id)
);

-- 4. Achievements & Badges Table
CREATE TABLE IF NOT EXISTS public.achievements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    badge_icon_url TEXT,
    criteria TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. User Achievements (Unlocked badges)
CREATE TABLE IF NOT EXISTS public.user_achievements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES public.achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, achievement_id)
);

-- Row Level Security (RLS) setup
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

-- Read Access Policies (Public can read courses/modules, users read their own progress)
CREATE POLICY "Courses are viewable by everyone" ON public.courses FOR SELECT USING (true);
CREATE POLICY "Modules are viewable by enrolled users" ON public.modules FOR SELECT USING (true); -- For now public to view curriculum
CREATE POLICY "Users can view their own progress" ON public.user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own progress" ON public.user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON public.user_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Achievements are viewable by everyone" ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Users can view their own unlocked achievements" ON public.user_achievements FOR SELECT USING (auth.uid() = user_id);

-- Seeding Initial Flagship Courses
INSERT INTO public.courses (title, description, difficulty_level) VALUES 
('YouTube Mastery From Zero to Millions', 'Everything YouTube. Algorithm, CTR, AVD, Audience Retention.', 'Beginner to Expert'),
('AI For YouTubers', 'Prompt Engineering, Reasoning Models, Vision, Voice Cloning, Video Gen.', 'Intermediate'),
('Agentic AI Engineering', 'AI Agents, Memory, MCP, Workflow Orchestration, Task Delegation.', 'Advanced'),
('Google Developer AI Ecosystem', 'Vertex AI, Gemini APIs, Firebase, Cloud Functions, Cloud Run.', 'Advanced'),
('AI Coding Engineer Academy', 'HTML, Next.js, React, APIs, Docker, CI/CD, Agentic AI Coding.', 'Intermediate'),
('AI Website & SaaS Builder', 'Build SaaS, Memberships, Payments, CRM, AI Integration.', 'Intermediate'),
('AI Automation & Productivity Systems', 'Zapier, n8n, Make, Custom Webhooks, AI Workers.', 'Intermediate'),
('Advanced YouTube Monetisation', 'AdSense, Digital Products, Licensing, Consulting.', 'Advanced'),
('Creator Business & Branding', 'Brand Identity, Psychology, Sales, Community, PR.', 'Intermediate'),
('AI Content Production Studio', 'Cinema Production, Lighting, AI Editing, VFX.', 'Intermediate'),
('Data Analytics & Growth Intelligence', 'BI, Predictive AI, Trend Detection, A/B Testing.', 'Advanced'),
('Enterprise Creator CEO Masterclass', 'Scaling to Multi-Million, Law, Tax, Investment, M&A.', 'Expert')
ON CONFLICT DO NOTHING;
