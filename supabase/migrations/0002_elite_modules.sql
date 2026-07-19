-- Migration 0002: Elite AI Coding Modules Injection

-- This script injects the ultra-advanced curriculum directly into the 'modules' table
-- linking them to the 'AI Coding Engineer Academy' and 'Agentic AI Engineering' courses.

-- First, ensure we have the UUIDs for the specific courses
DO $$
DECLARE
    coding_course_id UUID;
    agent_course_id UUID;
BEGIN
    SELECT id INTO coding_course_id FROM public.courses WHERE title = 'AI Coding Engineer Academy' LIMIT 1;
    SELECT id INTO agent_course_id FROM public.courses WHERE title = 'Agentic AI Engineering' LIMIT 1;

    IF coding_course_id IS NOT NULL THEN
        INSERT INTO public.modules (course_id, title, description, order_index) VALUES
        (coding_course_id, 'OpenCode Environment Setup', 'Configuring your Python 3.1x IDE sandbox and VS Code extensions.', 1),
        (coding_course_id, 'Advanced Python Algorithms', 'Retention-driven algorithms and massive data processing pipelines.', 2),
        (coding_course_id, 'Google Developer Cloud Integration', 'Deploying Dockerized containers on Google Cloud Run.', 3),
        (coding_course_id, 'Building SaaS Authentication', 'Implementing Supabase Auth and Row Level Security for your SaaS.', 4);
    END IF;

    IF agent_course_id IS NOT NULL THEN
        INSERT INTO public.modules (course_id, title, description, order_index) VALUES
        (agent_course_id, 'The Master Orchestrator Architecture', 'Designing the central command node for your AI Agent Swarm.', 1),
        (agent_course_id, 'Gemini Pro 1.5 Sub-Agents', 'Equipping sub-agents with specific system prompts and tool calling abilities.', 2),
        (agent_course_id, 'Memory and Context Window Limits', 'Using RAG and Pinecone to give your swarm persistent memory.', 3),
        (agent_course_id, 'Fully Autonomous YouTube Scripting', 'Triggering the swarm to generate, critique, and output a full video script.', 4);
    END IF;
END $$;
