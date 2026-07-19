'use client'

import { useState } from 'react'
import { Sparkles, Search, Type, Activity } from 'lucide-react'

export default function AISEOAssistantPage() {
  const [topic, setTopic] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="w-full max-w-4xl mx-auto h-[80vh] flex flex-col">
      <header className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-blue-600/20 p-2 rounded-xl border border-blue-500/30">
            <Sparkles className="w-6 h-6 text-blue-400" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">AI SEO Assistant</h2>
        </div>
        <p className="text-gray-400">Generate mathematically perfect titles, YouTube tags, and SEO-optimized descriptions engineered for the algorithm.</p>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-xl mb-6">
        <form onSubmit={handleGenerate} className="flex gap-4">
          <input
            className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="What is your video about? e.g. 'How to learn Next.js fast'"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={isGenerating || !topic.trim()}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 font-bold rounded-xl flex items-center gap-2 transition-colors"
          >
            {isGenerating ? <Activity className="w-5 h-5 animate-pulse" /> : <Search className="w-5 h-5" />}
            Generate SEO Metadata
          </button>
        </form>
      </div>

      <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center p-8 text-center shadow-lg backdrop-blur-xl text-gray-500">
        Enter a topic above to generate 10 high-CTR titles, a full description template, and search-optimized tags.
      </div>
    </div>
  )
}
