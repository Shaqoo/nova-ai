"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText, Code2, Image as ImageIcon, BarChart2, Mic, Globe, Sparkles,
  PenTool, Languages, Search, Zap, Video, Music, Database, ArrowRight, Star
} from "lucide-react";
import { useToast } from "@/components/Toast";

const tools = [
  { id: "writer", title: "AI Writer", desc: "Generate blog posts, emails, and marketing copy instantly.", icon: PenTool, color: "from-blue-500 to-cyan-400", badge: "Popular", category: "Content" },
  { id: "code", title: "Code Assistant", desc: "Write, debug, explain, and refactor code in any language.", icon: Code2, color: "from-purple-500 to-pink-500", badge: "New", category: "Dev" },
  { id: "image", title: "Image Generator", desc: "Create stunning visuals, mockups, and illustrations with AI.", icon: ImageIcon, color: "from-orange-500 to-rose-500", badge: null, category: "Creative" },
  { id: "analytics", title: "Data Analyzer", desc: "Upload CSVs and get instant AI-powered insights and charts.", icon: BarChart2, color: "from-green-500 to-teal-400", badge: "Beta", category: "Data" },
  { id: "voice", title: "Voice Transcriber", desc: "Convert speech to text with 99%+ accuracy in 50+ languages.", icon: Mic, color: "from-electric-blue to-purple-accent", badge: null, category: "Audio" },
  { id: "translate", title: "AI Translator", desc: "Translate content with cultural nuance, not just words.", icon: Languages, color: "from-yellow-500 to-orange-500", badge: null, category: "Language" },
  { id: "research", title: "Web Researcher", desc: "Autonomous AI that browses the web and compiles deep reports.", icon: Globe, color: "from-teal-500 to-cyan-400", badge: "Pro", category: "Research" },
  { id: "seo", title: "SEO Optimizer", desc: "Analyze and improve your content for search engine ranking.", icon: Search, color: "from-indigo-500 to-violet-500", badge: null, category: "Marketing" },
  { id: "workflow", title: "Auto-Pilot", desc: "Let AI run complex multi-step workflows autonomously.", icon: Zap, color: "from-amber-500 to-yellow-400", badge: "Popular", category: "Automation" },
  { id: "video", title: "Video Script", desc: "Generate engaging video scripts optimized for any platform.", icon: Video, color: "from-red-500 to-rose-400", badge: null, category: "Content" },
  { id: "music", title: "Audio Enhancer", desc: "Transcribe, summarize, and extract key points from podcasts.", icon: Music, color: "from-fuchsia-500 to-purple-400", badge: null, category: "Audio" },
  { id: "extract", title: "Data Extractor", desc: "Extract structured data from documents, PDFs, and images.", icon: Database, color: "from-slate-500 to-gray-500", badge: "New", category: "Data" },
];

const categories = ["All", "Content", "Dev", "Creative", "Data", "Audio", "Language", "Research", "Marketing", "Automation"];

const badgeColors: Record<string, string> = {
  Popular: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
  New: "bg-green-400/10 text-green-400 border-green-400/20",
  Beta: "bg-blue-400/10 text-blue-400 border-blue-400/20",
  Pro: "bg-purple-400/10 text-purple-400 border-purple-400/20",
};

export default function AIToolsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState<string[]>(["writer", "code"]);
  const { toast } = useToast();

  const filtered = tools.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === "All" || t.category === category;
    return matchesSearch && matchesCat;
  });

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto pb-32">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-1">AI Tools</h1>
          <p className="text-white/50">Explore {tools.length} AI-powered tools to supercharge your workflow.</p>
        </div>
        <div className="flex items-center gap-2 px-1 py-1 glass rounded-full border border-white/5">
          <Sparkles className="w-4 h-4 text-electric-blue ml-3" />
          <span className="text-sm text-white/60 pr-3">All tools included in Pro</span>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tools..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-5 py-3 focus:outline-none focus:border-electric-blue/50 transition-all text-sm placeholder:text-white/25"
            id="tool-search"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              category === cat
                ? "bg-white text-black"
                : "glass border border-white/10 text-white/50 hover:text-white hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass rounded-2xl overflow-hidden group hover:border-white/20 transition-all border border-white/5 cursor-pointer hover:-translate-y-0.5"
            onClick={() => toast(`Opening ${tool.title}...`, "info")}
          >
            <div className={`h-1 bg-gradient-to-r ${tool.color}`} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <tool.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2">
                  {tool.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${badgeColors[tool.badge]}`}>
                      {tool.badge}
                    </span>
                  )}
                  <button
                    onClick={e => { e.stopPropagation(); toggleFavorite(tool.id); }}
                    className="p-1.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <Star className={`w-4 h-4 transition-colors ${favorites.includes(tool.id) ? "text-yellow-400 fill-yellow-400" : "text-white/20 hover:text-white/50"}`} />
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-base mb-2 group-hover:text-white transition-colors">{tool.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{tool.desc}</p>

              <div className="flex items-center justify-between mt-5">
                <span className="text-xs text-white/30 font-medium">{tool.category}</span>
                <div className="flex items-center gap-1 text-xs font-medium text-electric-blue opacity-0 group-hover:opacity-100 transition-opacity">
                  Open tool <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Search className="w-12 h-12 text-white/10 mx-auto mb-4" />
          <p className="text-white/30">No tools match your search</p>
          <button onClick={() => { setSearch(""); setCategory("All"); }} className="mt-4 text-electric-blue text-sm hover:underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
