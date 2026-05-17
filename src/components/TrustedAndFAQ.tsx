"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const companies = [
  { name: "Vercel",  logo: "▲" },
  { name: "Linear",  logo: "◆" },
  { name: "Notion",  logo: "□" },
  { name: "Stripe",  logo: "S" },
  { name: "OpenAI",  logo: "○" },
  { name: "Figma",   logo: "F" },
  { name: "Raycast", logo: "⌘" },
  { name: "Loom",    logo: "●" },
];

const faqs = [
  {
    q: "What is Nova AI?",
    a: "Nova AI is an all-in-one AI workspace that lets you chat, generate content, automate workflows, and manage your AI operations from a single beautiful interface.",
  },
  {
    q: "How does the AI Chat work?",
    a: "Our AI chat is powered by advanced language models and provides context-aware responses. It remembers your past conversations and can handle complex, multi-step tasks.",
  },
  {
    q: "Can I build automations without coding?",
    a: "Absolutely. Our visual Workflow Builder lets you drag, drop, and connect AI blocks, triggers, and actions to create powerful automations — no code required.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. All data is encrypted at rest and in transit. We are SOC 2 Type II certified and GDPR compliant. Your data is never used to train our models.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Yes! Our Starter plan gives you 100 AI credits per month, access to the AI Chat, and 3 workflow automations — completely free, no credit card required.",
  },
  {
    q: "Can I invite my team?",
    a: "Yes, all paid plans include team seats. You can share projects, chat histories, workflows, and collaborate in real-time with your entire organization.",
  },
];

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.05 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        id={`faq-${i}`}
      >
        <span className="font-semibold text-white/90 group-hover:text-white transition-colors pr-4">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-white/40 transition-transform duration-300 shrink-0 ${
            open ? "rotate-180 text-electric-blue" : ""
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-5 text-white/55 leading-relaxed border-t border-white/5 pt-4 text-sm">
          {a}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function TrustedAndFAQ() {
  return (
    <>
      {/* ── Trusted By ── */}
      <section className="py-16 relative overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-white/25 text-xs font-semibold uppercase tracking-widest mb-10">
            Trusted by teams at the world&apos;s best companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            {companies.map((company, i) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2 text-white/25 hover:text-white/60 transition-colors cursor-default group"
              >
                <span className="text-xl font-mono group-hover:text-electric-blue transition-colors">
                  {company.logo}
                </span>
                <span className="font-semibold tracking-tight">{company.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-4"
            >
              Frequently asked{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-purple-accent">
                questions
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/50"
            >
              Everything you need to know about Nova AI.
            </motion.p>
          </div>

          <div className="space-y-3">
            {faqs.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
