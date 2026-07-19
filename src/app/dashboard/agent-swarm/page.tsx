'use client'

import { useState } from 'react'
import { Network, Plus, Play, Cpu, Bot, Search, BrainCircuit, Activity } from 'lucide-react'

export default function AgentSwarmPage() {
  const [isOrchestrating, setIsOrchestrating] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  const handleLaunchSwarm = () => {
    setIsOrchestrating(true)
    setLogs(['[SYSTEM] Initializing Master Orchestrator...'])
    
    setTimeout(() => {
      setLogs(prev => [...prev, '[AGENT: Researcher] Fetching trending keywords for niche...'])
    }, 1500)
    
    setTimeout(() => {
      setLogs(prev => [...prev, '[AGENT: Scriptwriter] Drafting hooks based on high-retention frameworks...'])
    }, 3000)
    
    setTimeout(() => {
      setLogs(prev => [...prev, '[AGENT: SEO Analyst] Generating mathematically optimized metadata...'])
    }, 4500)
    
    setTimeout(() => {
      setLogs(prev => [...prev, '[SYSTEM] Swarm tasks completed successfully. Output saved to memory.'])
      setIsOrchestrating(false)
    }, 6000)
  }

  return (
    <div className="w-full max-w-6xl mx-auto h-[85vh] flex flex-col">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-orange-600/20 p-2 rounded-xl border border-orange-500/30">
              <Network className="w-6 h-6 text-orange-400" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Agent Swarm Command Center</h2>
          </div>
          <p className="text-gray-400">Deploy unlimited concurrent Google AI agents to automate your YouTube workflow.</p>
        </div>
        
        <button 
          onClick={handleLaunchSwarm}
          disabled={isOrchestrating}
          className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] flex items-center gap-2 hover:scale-105"
        >
          {isOrchestrating ? <Activity className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
          Launch Master Swarm
        </button>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Configuration Pane */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Agent Node 1 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-xl relative overflow-hidden group hover:border-orange-500/50 transition-colors">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-orange-600/20 blur-3xl rounded-full" />
              <Search className="w-8 h-8 text-orange-400 mb-4" />
              <h3 className="font-bold text-lg mb-1">Researcher Agent</h3>
              <p className="text-xs text-gray-400 mb-4">Gemini Pro 1.5</p>
              <div className="text-sm bg-black/50 p-2 rounded-lg text-gray-300 border border-white/5">
                Role: Web scraping and trend analysis.
              </div>
            </div>

            {/* Agent Node 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-xl relative overflow-hidden group hover:border-blue-500/50 transition-colors">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-600/20 blur-3xl rounded-full" />
              <Bot className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="font-bold text-lg mb-1">Scriptwriter Agent</h3>
              <p className="text-xs text-gray-400 mb-4">Gemini Ultra 1.0</p>
              <div className="text-sm bg-black/50 p-2 rounded-lg text-gray-300 border border-white/5">
                Role: AVD optimized video scripts.
              </div>
            </div>

            {/* Agent Node 3 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-xl relative overflow-hidden group hover:border-purple-500/50 transition-colors">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-600/20 blur-3xl rounded-full" />
              <BrainCircuit className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="font-bold text-lg mb-1">SEO Analyst Agent</h3>
              <p className="text-xs text-gray-400 mb-4">Google Vertex AI</p>
              <div className="text-sm bg-black/50 p-2 rounded-lg text-gray-300 border border-white/5">
                Role: Algorithmic metadata packaging.
              </div>
            </div>
            
          </div>
          
          {/* Add Agent Button */}
          <button className="w-full py-6 bg-white/5 border border-dashed border-white/20 rounded-2xl text-gray-400 hover:text-white hover:border-white/40 transition-colors flex items-center justify-center gap-2 font-semibold">
            <Plus className="w-5 h-5" /> Provision New AI Agent Node
          </button>
        </div>

        {/* Live Swarm Telemetry Log */}
        <div className="bg-[#0A0A0A] border border-orange-500/20 rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
          <div className="bg-orange-950/30 border-b border-orange-500/20 px-4 py-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-bold text-orange-400 uppercase tracking-widest">Live Telemetry</span>
          </div>
          <div className="flex-1 p-6 font-mono text-xs text-green-400 overflow-y-auto space-y-2">
            {logs.length === 0 ? (
              <div className="text-gray-600 text-center mt-10">Swarm offline. Awaiting orders.</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="opacity-90">{`> ${log}`}</div>
              ))
            )}
            {isOrchestrating && (
              <div className="flex items-center gap-2 mt-4 text-orange-400 animate-pulse">
                <span className="w-2 h-4 bg-orange-400"></span> Processing Swarm Directives...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
