"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CTO, TechFlow",
    content: "Nova AI completely transformed how our engineering team operates. The smart code analysis is lightyears ahead of anything else we've tried.",
  },
  {
    name: "Marcus Chen",
    role: "Product Manager, Innovate",
    content: "The document generation feature saves me hours every week. It perfectly captures our brand voice and formatting requirements.",
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, StartupX",
    content: "It feels like having an entire operations team working alongside you. The speed and quality of responses are simply mind-blowing.",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Loved by forward-thinking teams.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-2xl relative"
            >
              <div className="text-4xl text-electric-blue/30 absolute top-4 right-6 font-serif">"</div>
              <p className="text-white/80 leading-relaxed mb-6 relative z-10">{t.content}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-white/10 to-white/5" />
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-sm text-white/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
