'use client'

import { useState } from 'react'
import { Sparkles, Image as ImageIcon, Upload, Loader2 } from 'lucide-react'

export default function AIThumbnailCriticPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Scaffold functionality: In a real app, this would upload the image to Supabase Storage
    // and then call an API route that uses Gemini Pro Vision to analyze the image.
    if (e.target.files && e.target.files[0]) {
      setIsAnalyzing(true)
      setTimeout(() => {
        setIsAnalyzing(false)
      }, 3000)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto h-[80vh] flex flex-col">
      <header className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-pink-600/20 p-2 rounded-xl border border-pink-500/30">
            <Sparkles className="w-6 h-6 text-pink-400" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">AI Thumbnail Critic</h2>
        </div>
        <p className="text-gray-400">Powered by Google Gemini Vision. Upload your thumbnail before publishing to get an estimated Click-Through Rate (CTR) and psychological breakdown.</p>
      </header>

      <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center p-8 text-center shadow-lg backdrop-blur-xl">
        {isAnalyzing ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-pink-400 animate-spin" />
            <h3 className="text-xl font-bold">Analyzing psychological triggers...</h3>
            <p className="text-gray-400">Gemini Vision is scanning for contrast, emotion, and text legibility.</p>
          </div>
        ) : (
          <>
            <div className="w-24 h-24 bg-pink-500/10 border border-pink-500/20 rounded-full flex items-center justify-center mb-6">
              <ImageIcon className="w-12 h-12 text-pink-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Drop your thumbnail here</h3>
            <p className="text-gray-400 mb-8 max-w-md">We will score it out of 100 based on MrBeast's retention frameworks, color theory, and facial recognition mapping.</p>
            
            <label className="cursor-pointer px-8 py-4 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-full transition-colors flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Image for Analysis
              <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
            </label>
          </>
        )}
      </div>
    </div>
  )
}
