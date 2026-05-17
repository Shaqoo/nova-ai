"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="absolute w-[800px] h-[800px] bg-electric-blue/20 rounded-full blur-[120px] opacity-50 mix-blend-screen" />
        <div className="absolute w-[600px] h-[600px] bg-purple-accent/20 rounded-full blur-[100px] opacity-50 mix-blend-screen translate-x-1/4 -translate-y-1/4" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-electric-blue/30"
        >
          <Sparkles className="w-4 h-4 text-electric-blue" />
          <span className="text-sm font-medium text-electric-blue">Introducing Nova AI 2.0</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-heading font-bold tracking-tighter mb-8 leading-tight"
        >
          The AI Workspace <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-purple-accent">
            Built For The Future
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto font-sans"
        >
          Chat, create, automate, and think faster with Nova AI. 
          Your intelligent workspace for everything.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link 
            href="/dashboard"
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:bg-white/90 transition-transform hover:scale-105 active:scale-95"
          >
            Start Free <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="px-8 py-4 rounded-full glass font-semibold text-lg hover:bg-white/10 transition-colors">
            Watch Demo
          </button>
        </motion.div>
      </div>

      {/* Mock AI dashboard preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="relative z-10 w-full max-w-6xl mx-auto mt-24 px-6"
      >
        <div className="relative rounded-2xl glass p-2 border-white/10 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="rounded-xl overflow-hidden bg-black/50 aspect-video relative border border-white/5 shadow-2xl">
            {/* Fake UI */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="absolute top-12 bottom-0 left-0 w-64 border-r border-white/5 bg-white/5 p-4 hidden md:block">
              {/* Sidebar items */}
              <div className="h-8 rounded-md bg-white/10 mb-4 w-full" />
              <div className="space-y-2">
                <div className="h-8 rounded-md bg-white/5 w-3/4" />
                <div className="h-8 rounded-md bg-white/5 w-5/6" />
                <div className="h-8 rounded-md bg-white/5 w-2/3" />
              </div>
            </div>
            <div className="absolute top-12 bottom-0 left-0 md:left-64 right-0 p-8 flex flex-col justify-end">
              <div className="max-w-3xl w-full mx-auto space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 shrink-0" />
                  <div className="h-16 rounded-2xl bg-white/5 w-3/4" />
                </div>
                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-electric-blue to-purple-accent shrink-0" />
                  <div className="h-24 rounded-2xl glass border-electric-blue/20 w-5/6 relative overflow-hidden">
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                  </div>
                </div>
              </div>
              <div className="max-w-3xl w-full mx-auto h-14 rounded-full glass border-white/10 flex items-center px-6">
                 <div className="w-4 h-4 rounded-full bg-white/20 animate-pulse" />
                 <div className="w-1 h-4 bg-white/50 ml-2 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
