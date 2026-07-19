"use client";

import { motion } from "framer-motion";
import { 
  PlaySquare, 
  Monitor, 
  Code2, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  BrainCircuit, 
  ShieldCheck, 
  Rocket,
  ArrowRight,
  TrendingUp,
  Cpu,
  Users,
  Video,
  Code,
  LineChart,
  Briefcase,
  Play
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleEnroll = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: 'masterclass_bundle' })
      });
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        router.push('/login?message=Please+create+an+account+or+log+in+first+to+enroll');
      }
    } catch (err) {
      console.error(err);
      router.push('/login?message=Please+create+an+account+or+log+in+first+to+enroll');
    } finally {
      setIsLoading(false);
    }
  };

  const fadeInUp: any = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const courses = [
    { title: "YouTube Mastery From Zero to Millions", desc: "Algorithm, CTR, AVD, Retention, SEO & Studio API", icon: <Play className="w-6 h-6" /> },
    { title: "AI For YouTubers", desc: "Prompt Engineering, Vision, Voice Cloning, Video Gen", icon: <BrainCircuit className="w-6 h-6" /> },
    { title: "Agentic AI Engineering", desc: "AI Agents, MCP, Workflow Orchestration, Task Delegation", icon: <Cpu className="w-6 h-6" /> },
    { title: "Antigravity Software Developer Expert", desc: "Antigravity IDE, Google Developer AI Ecosystem, Vertex AI", icon: <Code2 className="w-6 h-6" /> },
    { title: "AI Coding Engineer Academy", desc: "Next.js, React, APIs, Docker, CI/CD, Agentic AI Coding", icon: <Code className="w-6 h-6" /> },
    { title: "AI Website & SaaS Builder", desc: "Web Apps, Subscriptions, Auth, AI Integration", icon: <Monitor className="w-6 h-6" /> },
    { title: "AI Automation & Productivity", desc: "Zapier, n8n, Custom Webhooks, AI Workers", icon: <Rocket className="w-6 h-6" /> },
    { title: "Advanced YouTube Monetisation", desc: "Digital Products, Licensing, Consulting, Passive Income", icon: <LineChart className="w-6 h-6" /> },
    { title: "Creator Business & Branding", desc: "Brand Identity, Psychology, Sales, PR, Negotiation", icon: <Users className="w-6 h-6" /> },
    { title: "Advanced University Media Studies", desc: "Media Theory, Antigravity Video Processing, Cinema Generation", icon: <Video className="w-6 h-6" /> },
    { title: "Data Analytics & Growth", desc: "Business Intelligence, Predictive AI, Trend Detection", icon: <TrendingUp className="w-6 h-6" /> },
    { title: "Enterprise Creator CEO", desc: "Scaling, Law, Tax, Investment, Legacy Building", icon: <Briefcase className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-purple-500/30">
      
      {/* ----------------- HERO SECTION ----------------- */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-6">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[#050505]/80 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2874&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-600/20 blur-[150px] rounded-full mix-blend-screen" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full mix-blend-screen" />
        </div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-20 max-w-6xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold tracking-wide text-purple-200 uppercase">The Elite 12-Course Educational Ecosystem</span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            Antigravity Developer &<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500">
              Media Studies Academy PhD
            </span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
            The World's Most Advanced AI-Powered Creator Academy. A premium enterprise-grade educational ecosystem for ambitious YouTubers, AI developers, software engineers, and visionary entrepreneurs.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
            <button 
              onClick={handleEnroll}
              disabled={isLoading}
              className="w-full sm:w-auto px-10 py-5 text-xl font-bold text-black bg-white rounded-full hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {isLoading ? 'Processing...' : 'Enroll in the Academy - $3500'}
              <ArrowRight className="w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* ----------------- THE 12 FLAGSHIP COURSES ----------------- */}
      <section className="relative py-32 px-6 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-purple-900/10 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">12 Elite Flagship Courses</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Harvard. MIT. Google DeepMind. Anthropic. We combined the highest standards of education and software engineering into one unprecedented masterclass bundle. Each course is valued at $3,500+.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="group p-[1px] rounded-3xl bg-gradient-to-br from-white/10 to-transparent hover:from-purple-500/50 transition-all duration-500"
              >
                <div className="bg-[#0a0a0a] rounded-[22px] p-8 h-full flex flex-col relative overflow-hidden">
                  <div className="w-14 h-14 rounded-xl bg-purple-900/30 border border-purple-500/20 flex items-center justify-center mb-6 text-purple-400 group-hover:text-white group-hover:bg-purple-500 transition-colors">
                    {course.icon}
                  </div>
                  <div className="text-sm text-purple-400 font-bold tracking-wide uppercase mb-2">Course {i + 1}</div>
                  <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                  <p className="text-gray-400 leading-relaxed flex-1">{course.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------- PLATFORM FEATURES ----------------- */}
      <section className="relative py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Not Just A Course. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">A Software Ecosystem.</span>
              </h2>
              <ul className="space-y-6 mb-10">
                {[
                  "AI Mentor Chatbots trained on the curriculum",
                  "AI Thumbnail Critic & Vision Analysis",
                  "Agentic Workflows for automated research",
                  "Student Progress Tracking & Gamification",
                  "Real-time code labs & interactive projects"
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeInUp} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-purple-400" />
                    </div>
                    <div className="text-lg text-gray-300">{item}</div>
                  </motion.li>
                ))}
              </ul>
              <button 
                onClick={handleEnroll}
                disabled={isLoading}
                className="px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                Access the Developer Portal <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative aspect-square md:aspect-[4/3] w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-3xl blur-3xl opacity-20" />
              <div className="relative z-10 w-full h-full bg-black border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale" />
                <div className="relative z-20 text-center">
                  <Monitor className="w-20 h-20 text-white/50 mx-auto mb-4" />
                  <p className="text-2xl font-bold text-white/80">Interactive Labs Platform</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- FINAL CTA ----------------- */}
      <section className="py-24 px-6 text-center border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop')] opacity-5 bg-cover bg-center" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">The Next 12 Months Will Pass Anyway.</h2>
          <p className="text-xl text-gray-400 mb-12">Will you still be struggling with the algorithm, or will you be running a highly-optimized, AI-powered media empire powered by Google Developer tech?</p>
          <button 
            onClick={handleEnroll}
            disabled={isLoading}
            className="px-12 py-6 text-xl font-bold text-white bg-purple-600 rounded-full hover:bg-purple-500 hover:scale-105 transition-all shadow-[0_0_40px_rgba(147,51,234,0.5)] disabled:opacity-70"
          >
            {isLoading ? 'Processing...' : 'Enter the Academy'}
          </button>
        </div>
      </section>

    </div>
  );
}
