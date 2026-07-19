"use client";

import { motion } from "framer-motion";
import { Youtube, MonitorPlay, Code2, Sparkles, ChevronRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-purple-500/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/30 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/30 blur-[120px]" />
      </div>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-32 pb-24 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-200">The Ultimate 1-on-1 Experience</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            YouTube Obsession <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
              Masterclass & AI Developer
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
            The most expensive, comprehensive, technical, yet insanely fun program to build your empire. Learn channel creation, AI agentic integrations, Vibecoding, and OBS Studio—all in one place.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="px-8 py-4 text-lg font-bold text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group">
              Start Your Journey
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 text-lg font-bold text-black bg-gradient-to-r from-purple-500 to-blue-500 rounded-full hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300">
              Enroll Now - $3500 AUD
            </button>
          </motion.div>
        </motion.div>
      </main>

      {/* Features Grid */}
      <section className="relative z-10 px-6 py-24 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">What You Will Master</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">Real-life, hands-on experience combining technical deep-dives with creator essentials.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "AI Agentic Tools", icon: <Code2 />, desc: "Integrate powerful AI agent softwares to automate and scale your content creation." },
              { title: "Google Developer Tools", icon: <MonitorPlay />, desc: "Learn to leverage the Google Developer Program, APIs, and Vibecoding." },
              { title: "OBS & Livestreaming", icon: <Youtube />, desc: "Master OBS Studio for professional-grade livestreaming and recording." },
              { title: "Website Building", icon: <Sparkles />, desc: "Design and build stunning landing pages and platforms to own your audience." },
              { title: "YouTube Partner Program", icon: <MonitorPlay />, desc: "Monetization strategies, Ads, and everything to make your channel profitable." },
              { title: "1-on-1 Mentorship", icon: <CheckCircle2 />, desc: "Premium, personalized guidance tailored for beginners and curious creators." },
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
