'use client'

import { useChat } from '@ai-sdk/react'
import { Send, Bot, User, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function AIStrategistPage() {
  const { messages, sendMessage, status } = useChat()
  const isLoading = status === 'submitted' || status === 'streaming'
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim()) return
    sendMessage({ role: 'user', parts: [{ type: 'text', text: input }] })
    setInput('')
  }

  return (
    <div className="w-full max-w-4xl mx-auto h-[80vh] flex flex-col">
      <header className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-purple-600/20 p-2 rounded-xl border border-purple-500/30">
            <Sparkles className="w-6 h-6 text-purple-400" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">YouTube Strategist AI</h2>
        </div>
        <p className="text-gray-400">Powered by Google Gemini. Brainstorm viral ideas, script hooks, and thumbnails.</p>
      </header>

      <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl flex flex-col overflow-hidden shadow-lg">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center opacity-60">
              <Bot className="w-16 h-16 mb-4 text-purple-400" />
              <h3 className="text-xl font-bold mb-2">Ready to go viral?</h3>
              <p className="max-w-md text-gray-400">Ask me to analyze your niche, generate 10 clicky titles, or write a MrBeast-style 15-second hook for your next video.</p>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-purple-600/20 border border-purple-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-purple-400" />
                </div>
              )}
              
              <div className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                m.role === 'user' 
                  ? 'bg-purple-600 text-white rounded-br-none' 
                  : 'bg-black/50 border border-white/10 text-gray-200 rounded-bl-none prose prose-invert'
              }`}>
                {/* Note: In a real app we'd use a Markdown renderer like react-markdown here */}
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {m.parts.map((p, i) => (
                    p.type === 'text' ? <span key={i}>{p.text}</span> : null
                  ))}
                </div>
              </div>

              {m.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-blue-400" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4 justify-start">
              <div className="w-8 h-8 rounded-full bg-purple-600/20 border border-purple-500/30 flex items-center justify-center shrink-0 animate-pulse">
                <Bot className="w-4 h-4 text-purple-400" />
              </div>
              <div className="bg-black/50 border border-white/10 rounded-2xl rounded-bl-none px-5 py-4 flex gap-1 items-center">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-black/40 border-t border-white/10">
          <form onSubmit={onSubmit} className="relative flex items-center">
            <input
              className="w-full bg-black/50 border border-white/10 rounded-full pl-6 pr-14 py-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              value={input}
              placeholder="Ask the YouTube Strategist..."
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="absolute right-2 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white p-2 rounded-full transition-colors flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
