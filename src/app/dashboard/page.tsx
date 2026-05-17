"use client";
import { motion } from "framer-motion";
import { Users, Activity, Zap, FileText, ArrowUpRight, MessageSquare } from "lucide-react";

export default function DashboardOverview() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-32">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-1">Welcome back, Alex</h1>
          <p className="text-white/50">Here's what's happening with your AI workspace today.</p>
        </div>
        <button className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 font-medium transition-colors border border-white/5 whitespace-nowrap w-fit">
          Download Report
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Conversations", value: "1,248", change: "+12%", icon: MessageSquare, color: "text-blue-400" },
          { title: "Active Automations", value: "24", change: "+4%", icon: Zap, color: "text-yellow-400" },
          { title: "Documents Generated", value: "342", change: "+28%", icon: FileText, color: "text-green-400" },
          { title: "Team Members", value: "12", change: "+2", icon: Users, color: "text-purple-400" }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
               <stat.icon className={`w-24 h-24 ${stat.color} translate-x-8 -translate-y-8`} />
            </div>
            <div className="relative z-10">
              <div className="text-white/50 text-sm font-medium mb-4">{stat.title}</div>
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-green-400 font-medium bg-green-400/10 w-fit px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                {stat.change}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Animated Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-span-1 lg:col-span-2 glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold">AI Usage Overview</h2>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm text-white/70 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2 px-2 pb-4 border-b border-white/10 relative">
             <div className="absolute inset-0 bg-gradient-to-t from-electric-blue/5 to-transparent pointer-events-none" />
            {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: 0.5 + (i * 0.1), ease: "easeOut" }}
                  className="w-full bg-white/10 group-hover:bg-electric-blue rounded-t-sm transition-colors relative"
                >
                   <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                     {h * 12} credits
                   </div>
                </motion.div>
                <div className="text-xs text-white/30 font-mono">Day {i+1}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions & Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          <div className="glass p-6 rounded-2xl">
            <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "New Chat", icon: MessageSquare },
                { name: "Write Doc", icon: FileText },
                { name: "Automation", icon: Zap },
                { name: "Analyze", icon: Activity },
              ].map((action, i) => (
                <button key={i} className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex flex-col items-center gap-3 transition-colors">
                  <action.icon className="w-5 h-5 text-white/70" />
                  <span className="text-xs font-medium">{action.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { action: "Generated 'Q3 Marketing Plan'", time: "2m ago" },
                { action: "Updated 'Customer API' workflow", time: "1h ago" },
                { action: "Analyzed 1,400 rows of data", time: "3h ago" },
              ].map((act, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-electric-blue mt-1.5 shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-white/90">{act.action}</div>
                    <div className="text-xs text-white/40">{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
