'use client'

import { useState } from 'react'
import { Terminal, Play, Loader2, Code2, Save, Cpu } from 'lucide-react'

export default function IDESandboxPage() {
  const [code, setCode] = useState('# Elite Python 3.1x Environment\n# OpenCode AI Codex Engine Active\n\nimport os\nimport sys\n\ndef run_viral_algorithm():\n    print("Compiling psychological triggers...")\n    print("Executing retention loops...")\n    return "Algorithm Executed Successfully: 100M Views Predicted."\n\nprint(run_viral_algorithm())\n')
  const [output, setOutput] = useState<string | null>(null)
  const [isExecuting, setIsExecuting] = useState(false)

  const handleExecute = async () => {
    setIsExecuting(true)
    setOutput(null)
    try {
      const res = await fetch('/api/execute-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      })
      const data = await res.json()
      setOutput(data.output || data.error || 'Execution Finished with no output.')
    } catch (err) {
      setOutput('Critical Sandbox Error: Connection to Virtual Container Failed.')
    } finally {
      setIsExecuting(false)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto h-[85vh] flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-emerald-600/20 p-2 rounded-xl border border-emerald-500/30">
              <Terminal className="w-6 h-6 text-emerald-400" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">OpenCode IDE Sandbox</h2>
          </div>
          <p className="text-gray-400">Advanced Python 3.1x Secure Execution Environment. Powered by Google Developer Cloud.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-lg transition-colors flex items-center gap-2 border border-white/10">
            <Save className="w-4 h-4" /> Save Snapshot
          </button>
          <button 
            onClick={handleExecute}
            disabled={isExecuting}
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-lg transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(52,211,153,0.3)]"
          >
            {isExecuting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Execute Python
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Editor Pane */}
        <div className="bg-[#0D1117] border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
          <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-400 font-mono">
              <Code2 className="w-4 h-4 text-blue-400" /> main.py
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
          </div>
          
          <div className="flex-1 relative font-mono text-sm">
            <textarea
              className="absolute inset-0 w-full h-full bg-transparent text-emerald-400 p-6 resize-none focus:outline-none focus:ring-0 z-10"
              spellCheck="false"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            {/* Mock Line Numbers */}
            <div className="absolute top-0 left-0 bottom-0 w-12 bg-white/5 border-r border-white/10 flex flex-col items-end py-6 pr-2 text-gray-600 select-none pointer-events-none z-0">
              {code.split('\n').map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Output Console */}
        <div className="bg-black border border-emerald-500/30 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_30px_rgba(52,211,153,0.1)] relative">
          <div className="bg-emerald-900/20 border-b border-emerald-500/30 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-emerald-400 font-mono font-bold uppercase tracking-wider">
              <Cpu className="w-4 h-4" /> Secure Output Terminal
            </div>
          </div>
          <div className="flex-1 p-6 font-mono text-sm text-gray-300 overflow-y-auto">
            {isExecuting ? (
              <div className="flex flex-col gap-2 text-emerald-500">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Provisioning secure cloud container...
                </div>
                <div className="opacity-50">Mounting Python 3.1x environment...</div>
                <div className="opacity-50">Executing main.py payload...</div>
              </div>
            ) : output ? (
              <pre className="whitespace-pre-wrap">{output}</pre>
            ) : (
              <div className="text-gray-600 flex flex-col h-full items-center justify-center text-center">
                <Terminal className="w-12 h-12 mb-4 opacity-50" />
                No execution output yet.<br/>Click "Execute Python" to run your code in the cloud sandbox.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
