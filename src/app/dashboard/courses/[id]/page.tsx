import { createClient } from '@/utils/supabase/server'
import { PlaySquare, ChevronLeft, Lock } from 'lucide-react'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

export default async function CourseViewerPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/login')
  }

  // Verify enrollment
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('*')
    .eq('user_id', user.id)
    .eq('course_id', id)
    .single()

  if (!enrollment) {
    return (
      <div className="w-full flex flex-col items-center justify-center min-h-[50vh] text-center">
        <Lock className="w-16 h-16 text-red-500 mb-6" />
        <h2 className="text-3xl font-bold mb-4">Access Denied</h2>
        <p className="text-gray-400 mb-8 max-w-md">You do not have access to this premium content. If you believe this is an error, please contact your mentor.</p>
        <Link href="/dashboard" className="text-purple-400 hover:text-purple-300 font-bold transition-colors">
          &larr; Return to Dashboard
        </Link>
      </div>
    )
  }

  // Fetch course and modules
  const { data: course } = await supabase
    .from('courses')
    .select('*, modules(*)')
    .eq('id', id)
    .single()

  if (!course) {
    notFound()
  }

  // Sort modules
  const modules = course.modules?.sort((a: any, b: any) => a.order_index - b.order_index) || []

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8">
      {/* Video Player Main Area */}
      <div className="flex-1">
        <div className="mb-6 flex items-center text-gray-400 hover:text-white transition-colors">
          <Link href="/dashboard" className="flex items-center text-sm font-bold">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Courses
          </Link>
        </div>

        <div className="aspect-video w-full bg-black rounded-2xl border border-white/10 overflow-hidden relative shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center group mb-6">
           <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
           {modules.length > 0 && modules[0].video_url ? (
              <iframe 
                src={modules[0].video_url} 
                className="w-full h-full" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
           ) : (
              <div className="flex flex-col items-center text-gray-500 z-10">
                <PlaySquare className="w-16 h-16 mb-4 opacity-50" />
                <p>Select a module to begin</p>
              </div>
           )}
        </div>

        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <p className="text-gray-400 text-lg mb-8">{course.description}</p>
        
        {modules.length > 0 && (
          <div className="prose prose-invert max-w-none">
            <h3 className="text-xl font-bold mb-4">Module Description</h3>
            <p className="text-gray-300">{modules[0].content || "No detailed description provided for this module."}</p>
          </div>
        )}
      </div>

      {/* Curriculum Sidebar */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl sticky top-8">
          <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-4">Curriculum</h3>
          
          <div className="space-y-3">
            {modules.length === 0 ? (
              <p className="text-sm text-gray-500">Modules are being prepared...</p>
            ) : (
              modules.map((mod: any, index: number) => (
                <button 
                  key={mod.id} 
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-start gap-3 ${index === 0 ? 'bg-purple-600/20 border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]' : 'bg-black/40 border border-white/5 hover:bg-white/10'}`}
                >
                  <div className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-400'}`}>
                    {index + 1}
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold leading-tight mb-1 ${index === 0 ? 'text-white' : 'text-gray-300'}`}>{mod.title}</h4>
                    <p className="text-xs text-gray-500">Video Lesson</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
