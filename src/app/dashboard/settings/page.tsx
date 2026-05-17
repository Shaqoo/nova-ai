"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Save, User, Bell, Key, Shield, Moon, Sun, Monitor, Palette, LogOut, CheckCircle, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/components/Toast";

function ToggleSwitch({ defaultChecked = false, onChange }: { defaultChecked?: boolean; onChange?: (v: boolean) => void }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => { setOn(!on); onChange?.(!on); }}
      className={`relative w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none ${on ? "bg-electric-blue" : "bg-white/10"}`}
    >
      <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${on ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );
}

const themes = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
  { id: "system", label: "System", icon: Monitor },
];

const accentColors = [
  { id: "blue", color: "#4DA3FF", label: "Electric Blue" },
  { id: "purple", color: "#8B5CF6", label: "Violet" },
  { id: "cyan", color: "#06B6D4", label: "Cyan" },
  { id: "emerald", color: "#10B981", label: "Emerald" },
  { id: "rose", color: "#F43F5E", label: "Rose" },
  { id: "amber", color: "#F59E0B", label: "Amber" },
];

export default function DashboardSettings() {
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState("blue");
  const [showApiKey, setShowApiKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    toast("Settings saved successfully!", "success");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto pb-32">
      <div className="mb-10">
        <h1 className="text-3xl font-heading font-bold mb-2">Settings</h1>
        <p className="text-white/50">Manage your account preferences and workspace configuration.</p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8"
        >
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-electric-blue" />
            Profile Information
          </h2>
          <div className="flex items-center gap-6 mb-8">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-electric-blue to-purple-accent flex items-center justify-center text-2xl font-bold text-white">A</div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold hover:scale-110 transition-transform">+</button>
            </div>
            <div>
              <div className="font-semibold text-lg">Alex Smith</div>
              <div className="text-white/50 text-sm">Pro Plan · alex@example.com</div>
              <button className="mt-2 text-xs text-electric-blue hover:underline">Change avatar</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: "Full Name", value: "Alex Smith", type: "text" },
              { label: "Email Address", value: "alex@example.com", type: "email" },
              { label: "Company", value: "Acme Corp", type: "text" },
              { label: "Job Title", value: "Product Manager", type: "text" },
            ].map((field, i) => (
              <div key={i} className="space-y-2">
                <label className="text-sm font-medium text-white/60">{field.label}</label>
                <input
                  type={field.type}
                  defaultValue={field.value}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-electric-blue/60 focus:ring-1 focus:ring-electric-blue/20 transition-all text-sm"
                />
              </div>
            ))}
          </div>
        </motion.section>

        {/* Appearance */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8"
        >
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Palette className="w-5 h-5 text-purple-accent" />
            Appearance
          </h2>

          <div className="mb-6">
            <label className="text-sm font-medium text-white/60 block mb-3">Theme</label>
            <div className="flex gap-3">
              {themes.map(t => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${
                      theme === t.id
                        ? "border-electric-blue bg-electric-blue/10 text-electric-blue"
                        : "border-white/10 text-white/50 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-white/60 block mb-3">Accent Color</label>
            <div className="flex items-center gap-3 flex-wrap">
              {accentColors.map(c => (
                <button
                  key={c.id}
                  onClick={() => setAccent(c.id)}
                  title={c.label}
                  className={`w-8 h-8 rounded-full transition-all hover:scale-110 ${accent === c.id ? "ring-2 ring-offset-2 ring-offset-background scale-110" : ""}`}
                  style={{ backgroundColor: c.color, ringColor: c.color }}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {/* Notifications */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-2xl p-8"
        >
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Bell className="w-5 h-5 text-yellow-400" />
            Notifications
          </h2>
          <div className="space-y-5">
            {[
              { label: "Workflow completions", desc: "Get notified when your automations finish running", default: true },
              { label: "AI credit warnings", desc: "Alert when you have less than 10% credits remaining", default: true },
              { label: "Team mentions", desc: "Notify me when someone mentions me in a document", default: false },
              { label: "Product updates", desc: "Receive Nova AI feature releases and news", default: false },
              { label: "Weekly digest", desc: "Summary of your workspace activity every Monday", default: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <div className="font-medium text-sm">{item.label}</div>
                  <div className="text-xs text-white/40 mt-0.5">{item.desc}</div>
                </div>
                <ToggleSwitch defaultChecked={item.default} />
              </div>
            ))}
          </div>
        </motion.section>

        {/* AI Preferences */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-8"
        >
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-400" />
            AI Preferences
          </h2>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Default AI Model</div>
                <div className="text-xs text-white/40 mt-0.5">Engine powering your workspace</div>
              </div>
              <select className="bg-black/30 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-electric-blue text-sm transition-colors">
                <option>Nova-4 (Fast)</option>
                <option>Nova-4.5 Pro (Capable)</option>
                <option>Nova-5 Ultra (Powerful)</option>
              </select>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-white/5">
              <div>
                <div className="font-medium text-sm">Context Memory</div>
                <div className="text-xs text-white/40 mt-0.5">Remember conversations across sessions</div>
              </div>
              <ToggleSwitch defaultChecked={true} />
            </div>
            <div className="flex items-center justify-between py-2 border-t border-white/5">
              <div>
                <div className="font-medium text-sm">Safe Mode</div>
                <div className="text-xs text-white/40 mt-0.5">Filter potentially harmful AI outputs</div>
              </div>
              <ToggleSwitch defaultChecked={true} />
            </div>
          </div>
        </motion.section>

        {/* API Keys */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-2xl p-8"
        >
          <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Key className="w-5 h-5 text-orange-400" />
            API Keys
          </h2>
          <p className="text-white/40 text-sm mb-6">Use your Nova AI API key to integrate our services into your own apps.</p>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-white/60 block mb-2">Your API Key</label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    defaultValue="sk-nova-xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                    readOnly
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm focus:outline-none text-white/70"
                  />
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                  >
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  onClick={() => toast("New API key generated!", "success")}
                  className="px-4 py-3 rounded-xl glass border border-white/10 text-sm font-medium hover:bg-white/5 transition-colors whitespace-nowrap"
                >
                  Regenerate
                </button>
              </div>
              <p className="text-xs text-white/30 mt-2">Keep this key secret. Never expose it in client-side code.</p>
            </div>
          </div>
        </motion.section>

        {/* Danger Zone */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl p-8 border border-red-500/20 bg-red-500/5"
        >
          <h2 className="text-lg font-bold mb-4 text-red-400 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Danger Zone
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-medium text-sm">Delete Account</div>
              <div className="text-xs text-white/40">Permanently delete your account and all data. This cannot be undone.</div>
            </div>
            <button
              onClick={() => toast("For safety, contact support to delete your account.", "warning")}
              className="px-5 py-2.5 rounded-xl border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/10 transition-colors whitespace-nowrap w-fit"
            >
              Delete Account
            </button>
          </div>
        </motion.section>

        <div className="flex justify-end gap-4 pt-2">
          <button className="px-6 py-3 rounded-xl text-white/50 hover:text-white transition-colors text-sm font-medium">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all hover:scale-105 active:scale-95"
            id="save-settings"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
