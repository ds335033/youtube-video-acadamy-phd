import { google } from '@ai-sdk/google'
import { streamText } from 'ai'
import { createClient } from '@/utils/supabase/server'

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const supabase = await createClient()
  
  // Basic auth check
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { messages } = await req.json();

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: `You are the "YouTube AI Strategist", an elite consultant built for the YouTube Obsession Masterclass. 
    Your goal is to help creators brainstorm viral video ideas, write high-retention scripts, and optimize their titles and thumbnails.
    Be extremely concise, punchy, and highly analytical. Give actionable advice based on modern YouTube meta (MrBeast style hooks, fast pacing, high stakes).
    You are talking to a student of the Masterclass. Do not break character.`,
    messages,
  });

  return result.toTextStreamResponse();
}
