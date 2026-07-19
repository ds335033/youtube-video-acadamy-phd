import { createClient } from '@/utils/supabase/server'
import { PlaySquare, Clock, Code2, Monitor, ArrowRight, Award, Trophy, Flame } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Fetch the 12 flagship courses (we fallback to mock if DB is empty for demo)
  const { data: dbCourses } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true })
  
  // Try fetching user progress to demonstrate Gamification
  const { data: userProgress } = await supabase
    .from('user_progress')
    .select('*')
  
  // Calculate mock Gamification stats
  const xp = userProgress?.reduce((acc: number, curr: any) => acc + (curr.score || 0), 0) || 1250;
  const rank = "Elite Developer";
  const streak = 14;

  const hasCourses = dbCourses && dbCourses.length > 0;

  return (
    <div className="w-full">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Student Dashboard</h2>
        <p className="text-gray-400">Welcome to the Antigravity Developer & Media Studies Academy PhD.</p>
      </header>

      {/* Gamification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4 shadow-lg">
          <div className="p-3 bg-purple-600/20 rounded-xl border border-purple-500/30">
            <Trophy className="w-8 h-8 text-purple-400" />
          </div>
          <div>
            <div className="text-sm text-gray-400 font-medium">Global Rank</div>
            <div className="text-2xl font-bold text-white">{rank}</div>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4 shadow-lg">
          <div className="p-3 bg-blue-600/20 rounded-xl border border-blue-500/30">
            <Award className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <div className="text-sm text-gray-400 font-medium">Total XP</div>
            <div className="text-2xl font-bold text-white">{xp.toLocaleString()} XP</div>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4 shadow-lg">
          <div className="p-3 bg-pink-600/20 rounded-xl border border-pink-500/30">
            <Flame className="w-8 h-8 text-pink-400" />
          </div>
          <div>
            <div className="text-sm text-gray-400 font-medium">Learning Streak</div>
            <div className="text-2xl font-bold text-white">{streak} Days</div>
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold tracking-tight mb-6">The 12 Flagship Courses</h3>

      {hasCourses ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dbCourses.map((course: any, i: number) => {
            return (
              <div key={course.id} className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-all cursor-pointer shadow-lg hover:shadow-purple-500/20 flex flex-col">
                <div className="h-40 bg-black relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-black z-10" />
                  <div className="text-4xl font-black text-white/10 absolute z-15 left-4 top-4">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <PlaySquare className="w-12 h-12 text-white/20 group-hover:text-purple-500/50 transition-colors z-20" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2 flex-1">{course.description}</p>
                  
                  {/* Mock Progress Bar */}
                  <div className="w-full bg-white/10 rounded-full h-2 mb-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" style={{ width: `${Math.floor(Math.random() * 100)}%` }} />
                  </div>

                  <Link href={`/dashboard/courses/${course.id}`} className="flex items-center text-purple-400 font-bold hover:text-purple-300 transition-colors">
                    Continue Learning <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-white/5 border border-purple-500/30 p-10 flex flex-col items-center text-center backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full" />
          
          <div className="z-10 bg-black/50 p-4 rounded-full border border-white/10 mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
            <Monitor className="w-12 h-12 text-purple-400" />
          </div>
          
          <h3 className="text-2xl font-bold mb-4 z-10">Academy Database Uninitialized</h3>
          <p className="text-gray-400 max-w-lg mb-8 z-10">
            You must apply the Supabase SQL migration to seed the 12 Flagship Courses into your database before they appear here.
          </p>
        </div>
      )}
    </div>
  )
}
