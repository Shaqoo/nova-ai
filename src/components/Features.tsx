"use client";
import { motion } from "framer-motion";
import { MessageSquare, FileText, Zap, Users, Mic, Image as ImageIcon } from "lucide-react";

const features = [
  {
    title: "AI Chat Assistant",
    description: "Context-aware AI that understands your codebase and business logic.",
    icon: MessageSquare,
  },
  {
    title: "Smart Document Generation",
    description: "Instantly create reports, documentation, and presentations with AI.",
    icon: FileText,
  },
  {
    title: "AI Automation Workflows",
    description: "Automate repetitive tasks and connect your favorite tools seamlessly.",
    icon: Zap,
  },
  {
    title: "Real-time Team Collaboration",
    description: "Work together in a shared AI workspace with live updates.",
    icon: Users,
  },
  {
    title: "Voice AI",
    description: "Speak your commands and let Nova AI execute complex tasks instantly.",
    icon: Mic,
  },
  {
    title: "AI Image Generation",
    description: "Generate stunning visuals, mockups, and assets right in your workspace.",
    icon: ImageIcon,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Everything you need. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-purple-accent">Supercharged by AI.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Nova AI replaces your disjointed toolchain with one unified, intelligent workspace.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group glass p-8 rounded-2xl hover:bg-white/5 transition-colors relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-purple-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-electric-blue/50 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-white group-hover:text-electric-blue transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
