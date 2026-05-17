"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Sparkles, Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing",  label: "Pricing" },
  { href: "#faq",      label: "FAQ" },
  { href: "#",         label: "Docs" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-electric-blue to-purple-accent flex items-center justify-center shadow-lg shadow-electric-blue/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">Nova AI</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="hover:text-white transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-electric-blue group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/10 text-sm font-medium text-white/70 hover:text-white hover:border-white/20 transition-all"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
            >
              Get started <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
              id="mobile-menu-btn"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-0 right-0 z-40 glass border-b border-white/5 px-6 py-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/70 hover:text-white transition-colors font-medium py-1"
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3 border-t border-white/10">
                <Link
                  href="/dashboard"
                  className="text-center px-5 py-3 rounded-2xl glass border border-white/10 text-sm font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign in
                </Link>
                <Link
                  href="/dashboard"
                  className="text-center px-5 py-3 rounded-2xl bg-white text-black font-semibold text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Get started free
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
