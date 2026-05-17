"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { X, ExternalLink, Sparkles, ArrowRight } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Contact", "Press"],
  Resources: ["Docs", "API Reference", "Status", "Community", "Templates"],
};

const socials = [
  { label: "X (Twitter)", icon: X, href: "#" },
  { label: "LinkedIn", icon: ExternalLink, href: "#" },
  { label: "Website", icon: ExternalLink, href: "#" },
];

export function Footer() {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden border-t border-white/5">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-blue/40 to-transparent" />
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-10 mb-20 text-center relative overflow-hidden"
          style={{ boxShadow: "0 0 60px rgba(77,163,255,0.08)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 via-transparent to-purple-accent/10" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-electric-blue/30 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-electric-blue" />
              <span className="text-xs font-semibold text-electric-blue uppercase tracking-wider">
                Start for free today
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Ready to work smarter
              <br className="hidden md:block" /> with AI?
            </h2>
            <p className="text-white/50 mb-8 max-w-lg mx-auto">
              Join 50,000+ teams using Nova AI to build, create, and automate
              at superhuman speed.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
            >
              Get started free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-electric-blue to-purple-accent flex items-center justify-center shadow-lg shadow-electric-blue/20">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">
                Nova AI
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Your intelligent workspace built for the future. Chat, create,
              automate, and think faster than ever before.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all hover:scale-110"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            {/* Status badge */}
            <div className="flex items-center gap-2 mt-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-white/30">All systems operational</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-sm mb-4 text-white/80">{section}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
          <div>© {new Date().getFullYear()} Nova AI Inc. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
            <Link href="#" className="hover:text-white transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
