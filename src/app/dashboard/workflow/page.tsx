"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, MessageSquare, GitBranch, Database, Mail, Globe, Code2,
  Bell, Clock, Filter, Plus, Trash2, Play, ChevronRight, ChevronDown,
  Settings, ArrowRight, Sparkles, CheckCircle
} from "lucide-react";

type NodeType = "trigger" | "ai" | "action" | "condition";

interface WorkflowNode {
  id: string;
  type: NodeType;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  x: number;
  y: number;
  configured: boolean;
}

const initialNodes: WorkflowNode[] = [
  { id: "1", type: "trigger", title: "Schedule Trigger", subtitle: "Every Monday 9:00 AM", icon: Clock, color: "from-orange-500 to-amber-500", x: 60, y: 40, configured: true },
  { id: "2", type: "ai", title: "AI Content Writer", subtitle: "Nova-4.5 Pro · GPT Mode", icon: Sparkles, color: "from-electric-blue to-purple-accent", x: 60, y: 200, configured: true },
  { id: "3", type: "condition", title: "Quality Check", subtitle: "Score > 80%", icon: Filter, color: "from-yellow-500 to-orange-500", x: 60, y: 360, configured: true },
  { id: "4", type: "action", title: "Send Email", subtitle: "To: marketing@acme.com", icon: Mail, color: "from-green-500 to-emerald-500", x: -160, y: 520, configured: true },
  { id: "5", type: "action", title: "Save to Database", subtitle: "Airtable · Content Table", icon: Database, color: "from-blue-500 to-cyan-500", x: 280, y: 520, configured: false },
];

const nodeTemplates = [
  { type: "trigger" as NodeType, title: "HTTP Webhook", icon: Globe, color: "from-orange-500 to-red-500" },
  { type: "trigger" as NodeType, title: "Email Received", icon: Mail, color: "from-orange-500 to-amber-500" },
  { type: "ai" as NodeType, title: "AI Summarizer", icon: Sparkles, color: "from-electric-blue to-purple-accent" },
  { type: "ai" as NodeType, title: "Code Generator", icon: Code2, color: "from-purple-accent to-pink-500" },
  { type: "action" as NodeType, title: "Send Slack", icon: Bell, color: "from-green-500 to-teal-500" },
  { type: "action" as NodeType, title: "GitHub PR", icon: GitBranch, color: "from-gray-600 to-gray-500" },
];

const typeColors: Record<NodeType, string> = {
  trigger: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  ai: "text-electric-blue bg-electric-blue/10 border-electric-blue/20",
  action: "text-green-400 bg-green-400/10 border-green-400/20",
  condition: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
};

function NodeCard({ node, selected, onClick, onDelete }: {
  node: WorkflowNode;
  selected: boolean;
  onClick: () => void;
  onDelete: () => void;
}) {
  const Icon = node.icon;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`relative cursor-pointer rounded-2xl glass border transition-all select-none ${
        selected ? "border-electric-blue/60 shadow-[0_0_20px_rgba(77,163,255,0.2)]" : "border-white/10 hover:border-white/20"
      }`}
    >
      {/* Delete button */}
      <button
        onClick={e => { e.stopPropagation(); onDelete(); }}
        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500/80 text-white opacity-0 group-hover:opacity-100 hover:!opacity-100 flex items-center justify-center z-10 transition-opacity"
      >
        <Trash2 className="w-3 h-3" />
      </button>

      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center shrink-0`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm text-white truncate">{node.title}</div>
            <div className="text-xs text-white/40 truncate mt-0.5">{node.subtitle}</div>
          </div>
          {node.configured ? (
            <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
          ) : (
            <div className="w-4 h-4 rounded-full border-2 border-yellow-400 shrink-0" />
          )}
        </div>

        <div className={`mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${typeColors[node.type]}`}>
          {node.type.charAt(0).toUpperCase() + node.type.slice(1)}
        </div>
      </div>
    </motion.div>
  );
}

const connectorSVG = (
  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: "visible" }}>
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill="rgba(77,163,255,0.5)" />
      </marker>
    </defs>
    {/* Main vertical line */}
    <line x1="50%" y1="120px" x2="50%" y2="200px" stroke="rgba(77,163,255,0.3)" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#arrowhead)" />
    <line x1="50%" y1="280px" x2="50%" y2="360px" stroke="rgba(77,163,255,0.3)" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#arrowhead)" />
    {/* Branch lines */}
    <path d="M 50% 440px L 25% 440px L 25% 520px" stroke="rgba(34,197,94,0.4)" strokeWidth="2" fill="none" strokeDasharray="4 4" markerEnd="url(#arrowhead)" />
    <path d="M 50% 440px L 75% 440px L 75% 520px" stroke="rgba(59,130,246,0.4)" strokeWidth="2" fill="none" strokeDasharray="4 4" markerEnd="url(#arrowhead)" />
  </svg>
);

export default function WorkflowBuilder() {
  const [nodes, setNodes] = useState(initialNodes);
  const [selected, setSelected] = useState<string | null>("1");
  const [running, setRunning] = useState(false);
  const [showPanel, setShowPanel] = useState(true);

  const deleteNode = (id: string) => setNodes(prev => prev.filter(n => n.id !== id));

  const addNode = (template: typeof nodeTemplates[0]) => {
    const newNode: WorkflowNode = {
      id: Date.now().toString(),
      type: template.type,
      title: template.title,
      subtitle: "Click to configure",
      icon: template.icon,
      color: template.color,
      x: 0,
      y: nodes.length * 160,
      configured: false,
    };
    setNodes(prev => [...prev, newNode]);
  };

  const handleRun = () => {
    setRunning(true);
    setTimeout(() => setRunning(false), 3000);
  };

  const selectedNode = nodes.find(n => n.id === selected);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Canvas */}
      <div className="flex-1 relative overflow-auto bg-[radial-gradient(circle_at_center,rgba(77,163,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]">
        {/* Toolbar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-black/60 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center gap-3">
            <h1 className="font-heading font-bold text-lg">Weekly Content Workflow</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-green-400/10 text-green-400 text-xs font-medium border border-green-400/20">
              Active
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPanel(!showPanel)}
              className="p-2 rounded-xl glass border border-white/10 hover:border-white/20 transition-colors text-white/50 hover:text-white"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 rounded-xl glass border border-white/10 text-sm font-medium text-white/70 hover:text-white transition-colors">
              Save Draft
            </button>
            <button
              onClick={handleRun}
              disabled={running}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                running
                  ? "bg-green-500 text-white animate-pulse"
                  : "bg-white text-black hover:bg-white/90 hover:scale-105 active:scale-95"
              }`}
              id="run-workflow"
            >
              {running ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Running...</>
              ) : (
                <><Play className="w-4 h-4 fill-black" /> Run Workflow</>
              )}
            </button>
          </div>
        </div>

        {/* Nodes */}
        <div className="relative min-h-[700px] max-w-lg mx-auto p-8 pt-12">
          {connectorSVG}
          <div className="grid grid-cols-1 gap-0 relative z-10">
            {/* Node 1 - Trigger */}
            <div className="group mb-12">
              <NodeCard node={nodes[0] || initialNodes[0]} selected={selected === "1"} onClick={() => setSelected("1")} onDelete={() => deleteNode("1")} />
            </div>
            {/* Node 2 - AI */}
            <div className="group mb-12">
              <NodeCard node={nodes[1] || initialNodes[1]} selected={selected === "2"} onClick={() => setSelected("2")} onDelete={() => deleteNode("2")} />
            </div>
            {/* Node 3 - Condition */}
            <div className="group mb-12">
              <NodeCard node={nodes[2] || initialNodes[2]} selected={selected === "3"} onClick={() => setSelected("3")} onDelete={() => deleteNode("3")} />
            </div>
            {/* Branch row */}
            <div className="grid grid-cols-2 gap-4">
              {[nodes[3] || initialNodes[3], nodes[4] || initialNodes[4]].map((node, i) => (
                <div key={node.id} className="group">
                  <NodeCard node={node} selected={selected === node.id} onClick={() => setSelected(node.id)} onDelete={() => deleteNode(node.id)} />
                </div>
              ))}
            </div>
          </div>

          {/* Add node button */}
          <div className="flex justify-center mt-10">
            <button
              onClick={() => addNode(nodeTemplates[Math.floor(Math.random() * nodeTemplates.length)])}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl glass border border-dashed border-white/20 hover:border-electric-blue/50 hover:bg-electric-blue/5 text-white/40 hover:text-electric-blue transition-all text-sm font-medium"
              id="add-node"
            >
              <Plus className="w-4 h-4" />
              Add Node
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-l border-white/5 bg-black/40 overflow-hidden shrink-0"
          >
            <div className="w-80 h-full overflow-y-auto p-5">
              {selectedNode ? (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold">Node Config</h3>
                    <button onClick={() => setSelected(null)} className="text-white/30 hover:text-white transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className={`flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br ${selectedNode.color} bg-opacity-20 mb-6`}>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${selectedNode.color} flex items-center justify-center`}>
                      <selectedNode.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{selectedNode.title}</div>
                      <div className="text-xs text-white/50">{selectedNode.type.charAt(0).toUpperCase() + selectedNode.type.slice(1)} Node</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-white/40 uppercase tracking-wider block mb-2">Node Name</label>
                      <input
                        defaultValue={selectedNode.title}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-electric-blue/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-white/40 uppercase tracking-wider block mb-2">Configuration</label>
                      <textarea
                        defaultValue={selectedNode.subtitle}
                        rows={3}
                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-electric-blue/50 transition-colors resize-none"
                      />
                    </div>
                    {selectedNode.type === "ai" && (
                      <div>
                        <label className="text-xs font-medium text-white/40 uppercase tracking-wider block mb-2">AI Model</label>
                        <select className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-electric-blue/50 transition-colors">
                          <option>Nova-4 (Fast)</option>
                          <option>Nova-4.5 Pro</option>
                          <option>Nova-5 Ultra</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-bold mb-5">Add Blocks</h3>
                  <div className="space-y-2">
                    {nodeTemplates.map((t, i) => (
                      <button
                        key={i}
                        onClick={() => addNode(t)}
                        className="w-full flex items-center gap-3 p-3 rounded-xl glass border border-white/5 hover:border-white/15 text-left transition-colors group"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center shrink-0`}>
                          <t.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{t.title}</span>
                        <Plus className="w-4 h-4 text-white/20 group-hover:text-electric-blue ml-auto transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
