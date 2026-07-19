import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { BookOpen, Calendar, LogOut, Settings, Sparkles, Terminal, Network, User } from 'lucide-react'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-white/5 backdrop-blur-xl flex flex-col z-20">
        <div className="p-6 border-b border-white/10">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
                 <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="font-bold text-sm tracking-tight">Academy PhD</h1>
                <p className="text-xs text-gray-400">Student Portal</p>
              </div>
           </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium">
            <BookOpen className="w-4 h-4 text-purple-400" />
            My Courses
          </Link>
          <Link href="/dashboard/ai-strategist" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-purple-500/30 hover:border-purple-400 transition-colors text-sm font-medium shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <Sparkles className="w-4 h-4 text-purple-400" />
            AI Mentor Chatbot
          </Link>
          <Link href="/dashboard/ai-thumbnail" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-pink-900/40 to-purple-900/40 border border-pink-500/30 hover:border-pink-400 transition-colors text-sm font-medium shadow-[0_0_15px_rgba(236,72,153,0.15)]">
            <Sparkles className="w-4 h-4 text-pink-400" />
            AI Thumbnail Critic
          </Link>
          <Link href="/dashboard/ai-seo" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border border-blue-500/30 hover:border-blue-400 transition-colors text-sm font-medium shadow-[0_0_15px_rgba(59,130,246,0.15)]">
            <Sparkles className="w-4 h-4 text-blue-400" />
            AI SEO Assistant
          </Link>
          <Link href="/dashboard/ide" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium">
            <Terminal className="w-4 h-4 text-emerald-400" />
            IDE Sandbox
          </Link>
          <Link href="/dashboard/agent-swarm" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium">
            <Network className="w-4 h-4 text-orange-400" />
            Agent Swarm
          </Link>
          <Link href="/dashboard/booking" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium">
            <Calendar className="w-4 h-4 text-blue-400" />
            1-on-1 Mentorship
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium text-gray-400 hover:text-white">
            <Settings className="w-4 h-4" />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="bg-purple-600/20 p-2 rounded-full">
              <User className="w-4 h-4 text-purple-400" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user.email}</p>
            </div>
          </div>
          <form action="/auth/signout" method="post">
            <button className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors text-sm font-medium">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/30 blur-[150px]" />
        </div>
        <div className="relative z-10 p-8 max-w-6xl mx-auto min-h-full">
          {children}
        </div>
      </main>
    </div>
  )
}
