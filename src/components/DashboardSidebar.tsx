"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, MessageSquare, Settings, CreditCard, Sparkles,
  LogOut, ChevronLeft, Zap, Workflow, Grid3X3
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/components/Toast";

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Chat", href: "/dashboard/chat", icon: MessageSquare },
  { name: "AI Tools", href: "/dashboard/tools", icon: Grid3X3 },
  { name: "Workflows", href: "/dashboard/workflow", icon: Workflow },
  { name: "Billing", href: "/dashboard/pricing", icon: CreditCard },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { toast } = useToast();

  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 256 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen bg-black/50 border-r border-white/5 flex flex-col relative shrink-0 overflow-hidden"
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-white/10 border border-white/5 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        id="sidebar-toggle"
      >
        <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
      </button>

      {/* Logo */}
      <div className="h-20 flex items-center px-5 border-b border-white/5 shrink-0">
        <Link href="/" className="flex items-center gap-2.5 overflow-hidden whitespace-nowrap">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-electric-blue to-purple-accent flex items-center justify-center shrink-0 shadow-lg shadow-electric-blue/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-heading font-bold text-xl tracking-tight"
              >
                Nova AI
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav */}
      <div className="flex-1 py-5 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all relative group ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-white/45 hover:bg-white/5 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute left-0 w-1 h-7 bg-electric-blue rounded-r-full"
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                />
              )}
              <item.icon className={`w-5 h-5 shrink-0 transition-colors ${isActive ? "text-electric-blue" : "group-hover:text-white/80"}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-medium whitespace-nowrap text-sm"
                  >
                    {item.name}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-white/5 space-y-2 shrink-0">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass p-4 rounded-xl relative overflow-hidden group mb-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-purple-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-electric-blue" />
                  <span className="text-sm font-semibold">Pro Plan</span>
                </div>
                <span className="text-xs text-white/40">80%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "80%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-gradient-to-r from-electric-blue to-purple-accent h-1.5 rounded-full"
                />
              </div>
              <div className="text-xs text-white/40">800 / 1,000 credits used</div>
            </div>
          </motion.div>
        )}

        {/* User */}
        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors cursor-pointer ${collapsed ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-electric-blue/80 to-purple-accent/80 flex items-center justify-center text-sm font-bold shrink-0">A</div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">Alex Smith</div>
                <div className="text-xs text-white/40 truncate">alex@example.com</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link
          href="/"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/40 hover:bg-white/5 hover:text-white transition-all ${collapsed ? "justify-center" : ""}`}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-medium text-sm whitespace-nowrap">
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>
    </motion.aside>
  );
}
