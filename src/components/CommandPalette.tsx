"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MessageSquare, FileText, Zap, Settings, LayoutDashboard, Workflow, CreditCard, ArrowRight, Command } from "lucide-react";
import Link from "next/link";

const commands = [
  { id: "dashboard", label: "Go to Dashboard", icon: LayoutDashboard, href: "/dashboard", category: "Navigation" },
  { id: "chat", label: "Open AI Chat", icon: MessageSquare, href: "/dashboard/chat", category: "Navigation" },
  { id: "workflow", label: "Workflow Builder", icon: Workflow, href: "/dashboard/workflow", category: "Navigation" },
  { id: "tools", label: "AI Tools", icon: Zap, href: "/dashboard/tools", category: "Navigation" },
  { id: "settings", label: "Settings", icon: Settings, href: "/dashboard/settings", category: "Navigation" },
  { id: "billing", label: "Billing & Plans", icon: CreditCard, href: "/dashboard/pricing", category: "Navigation" },
  { id: "new-chat", label: "Start New Chat", icon: MessageSquare, href: "/dashboard/chat", category: "Actions" },
  { id: "new-doc", label: "Generate Document", icon: FileText, href: "/dashboard/tools", category: "Actions" },
  { id: "new-workflow", label: "Create Workflow", icon: Workflow, href: "/dashboard/workflow", category: "Actions" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const toggle = useCallback(() => {
    setOpen(o => !o);
    setQuery("");
    setSelected(0);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggle]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && filtered[selected]) {
      window.location.href = filtered[selected].href;
      setOpen(false);
    }
  };

  const grouped = filtered.reduce((acc, cmd) => {
    if (!acc[cmd.category]) acc[cmd.category] = [];
    acc[cmd.category].push(cmd);
    return acc;
  }, {} as Record<string, typeof commands>);

  return (
    <>
      {/* Trigger button in navbar */}
      <button
        onClick={toggle}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-white/40 text-sm hover:text-white/70 transition-colors"
        id="cmd-palette-trigger"
      >
        <Search className="w-3.5 h-3.5" />
        <span>Search...</span>
        <div className="flex items-center gap-0.5 ml-2">
          <kbd className="px-1.5 py-0.5 text-xs bg-white/10 rounded">⌘</kbd>
          <kbd className="px-1.5 py-0.5 text-xs bg-white/10 rounded">K</kbd>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4"
            onClick={() => setOpen(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-xl glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ boxShadow: "0 0 60px rgba(77,163,255,0.15)" }}
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                <Search className="w-5 h-5 text-white/40 shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => { setQuery(e.target.value); setSelected(0); }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search commands..."
                  className="flex-1 bg-transparent outline-none text-white placeholder:text-white/30 text-base"
                  id="cmd-search-input"
                />
                <kbd className="text-xs text-white/30 bg-white/5 px-2 py-1 rounded border border-white/10">ESC</kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {Object.entries(grouped).length === 0 ? (
                  <div className="text-center py-10 text-white/30 text-sm">No commands found</div>
                ) : (
                  Object.entries(grouped).map(([category, items]) => {
                    let globalIndex = 0;
                    return (
                      <div key={category}>
                        <div className="px-4 py-2 text-xs font-semibold text-white/30 uppercase tracking-wider">{category}</div>
                        {items.map((cmd) => {
                          const idx = filtered.indexOf(cmd);
                          return (
                            <Link
                              key={cmd.id}
                              href={cmd.href}
                              onClick={() => setOpen(false)}
                              className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-colors ${
                                selected === idx ? "bg-electric-blue/20 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                              }`}
                              onMouseEnter={() => setSelected(idx)}
                              id={`cmd-${cmd.id}`}
                            >
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                selected === idx ? "bg-electric-blue/30" : "bg-white/5"
                              }`}>
                                <cmd.icon className="w-4 h-4" />
                              </div>
                              <span className="flex-1 text-sm font-medium">{cmd.label}</span>
                              {selected === idx && <ArrowRight className="w-4 h-4 text-electric-blue" />}
                            </Link>
                          );
                        })}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-white/10 px-4 py-2.5 flex items-center gap-4 text-xs text-white/30">
                <span className="flex items-center gap-1"><kbd className="bg-white/5 border border-white/10 rounded px-1">↑↓</kbd> navigate</span>
                <span className="flex items-center gap-1"><kbd className="bg-white/5 border border-white/10 rounded px-1">↵</kbd> open</span>
                <span className="flex items-center gap-1"><kbd className="bg-white/5 border border-white/10 rounded px-1">ESC</kbd> close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
