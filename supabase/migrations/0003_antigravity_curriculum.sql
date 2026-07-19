-- Migration 0003: Antigravity Advanced University Media Studies

-- This script injects the 'Antigravity Software Developer Expert Courses' 
-- and 'Advanced University Media Studies' into the curriculum ecosystem.

-- First, ensure we have the UUIDs for the specific courses
DO $$
DECLARE
    dev_course_id UUID;
    media_course_id UUID;
BEGIN
    SELECT id INTO dev_course_id FROM public.courses WHERE title = 'Google Developer AI Ecosystem' LIMIT 1;
    SELECT id INTO media_course_id FROM public.courses WHERE title = 'AI Content Production Studio' LIMIT 1;

    -- Injecting Antigravity Developer Modules
    IF dev_course_id IS NOT NULL THEN
        INSERT INTO public.modules (course_id, title, description, order_index) VALUES
        (dev_course_id, 'Antigravity IDE & Ecosystem Basics', 'Mastering the Antigravity Software Developer environment for AI workflows.', 1),
        (dev_course_id, 'Antigravity AI Agent Protocols', 'Configuring subagents, skills, and plugins using the Antigravity CLI.', 2),
        (dev_course_id, 'Enterprise Antigravity Deployment', 'Pushing Antigravity projects to production Google Cloud environments.', 3);
    END IF;

    -- Injecting Advanced University Media Studies
    IF media_course_id IS NOT NULL THEN
        INSERT INTO public.modules (course_id, title, description, order_index) VALUES
        (media_course_id, 'Advanced University Media Theory', 'Harvard-level cognitive media studies and audience psychology.', 1),
        (media_course_id, 'Antigravity Video Processing', 'Using Antigravity agentic workflows to automate raw 4K video ingestion.', 2),
        (media_course_id, 'Cinematic AI Generation', 'Integrating Sora and Gemini Vision into your post-production pipeline.', 3);
    END IF;
END $$;
