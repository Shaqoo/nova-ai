"use client";
import { useState, useEffect, useRef } from "react";
import { Send, Bot, User, Paperclip, Mic, Code2, MoreHorizontal, Copy, ThumbsUp, RefreshCw, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const suggestedPrompts = [
  "Write a product launch email for a SaaS tool",
  "Explain quantum computing in simple terms",
  "Create a React component for a dashboard card",
  "Summarize the key points of my meeting notes",
  "Help me debug this JavaScript error",
  "Draft a LinkedIn post about AI trends",
];

const initialMessages = [
  {
    role: "assistant" as const,
    text: "Welcome to Nova AI! I'm your intelligent workspace assistant. I can help you write, code, analyze, brainstorm, and automate. What would you like to work on today?",
    time: "just now",
  },
];

function TypingIndicator() {
  return (
    <div className="flex gap-4 max-w-3xl mr-auto">
      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-electric-blue to-purple-accent flex items-center justify-center shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="px-5 py-4 rounded-2xl glass border border-white/5 flex items-center gap-2">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-electric-blue"
            style={{ animation: `typing-dot 1.2s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </div>
    </div>
  );
}

function MessageBubble({ msg, isNew }: { msg: typeof initialMessages[0]; isNew?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copyText = () => {
    navigator.clipboard.writeText(msg.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isCode = msg.text.includes("```");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-4 group ${msg.role === "user" ? "ml-auto flex-row-reverse max-w-2xl" : "mr-auto max-w-3xl"}`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
        msg.role === "user"
          ? "bg-white/10"
          : "bg-gradient-to-tr from-electric-blue to-purple-accent"
      }`}>
        {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <div className={`px-5 py-4 rounded-2xl text-sm leading-relaxed ${
          msg.role === "user"
            ? "bg-white/10 rounded-tr-sm"
            : "glass border border-white/5 rounded-tl-sm"
        }`}>
          {msg.text}
        </div>

        {msg.role === "assistant" && (
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={copyText}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
            >
              {copied ? <><Copy className="w-3 h-3" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy</>}
            </button>
            <button className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5">
              <ThumbsUp className="w-3 h-3" /> Good
            </button>
            <button className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5">
              <RefreshCw className="w-3 h-3" /> Retry
            </button>
            <span className="text-xs text-white/20 ml-auto">{msg.time}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function DashboardChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [isVoice, setIsVoice] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages(prev => [...prev, { role: "user", text: msg, time: "just now" }]);
    setInput("");
    setShowSuggestions(false);
    setIsTyping(true);

    const responses = [
      "I've analyzed your request and here's what I think: this is a fascinating challenge that touches on multiple dimensions. Let me break it down step by step...",
      "Great question! Based on current best practices and my analysis, I recommend the following approach. First, let's consider the context...",
      "I can help you with that. Here's a comprehensive response that addresses all the key points you raised...",
      "Excellent prompt! I've thought about this carefully. The most effective solution involves a multi-layered strategy that combines...",
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: "assistant", text: randomResponse, time: "just now" }]);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-black/20">
      {/* Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/40 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-electric-blue to-purple-accent flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-background" />
          </div>
          <div>
            <div className="font-semibold text-sm">Nova Assistant</div>
            <div className="text-xs text-green-400 flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Online · Nova-4.5 Pro
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white">
            <Code2 className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Suggested prompts */}
        <AnimatePresence>
          {showSuggestions && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="mb-8"
            >
              <p className="text-center text-white/30 text-sm mb-5 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-electric-blue" />
                Suggested prompts
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {suggestedPrompts.map((p, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => handleSend(p)}
                    className="text-left px-4 py-3 rounded-xl glass border border-white/5 hover:border-electric-blue/30 hover:bg-electric-blue/5 transition-all text-sm text-white/60 hover:text-white group"
                  >
                    <span className="text-electric-blue mr-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    {p}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} isNew={i === messages.length - 1} />
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-5 bg-black/40 border-t border-white/5 shrink-0">
        <div className="max-w-4xl mx-auto">
          <div
            className="relative rounded-2xl glass border border-white/10 focus-within:border-electric-blue/50 transition-all"
            style={{ boxShadow: "0 0 0 0 rgba(77,163,255,0)" }}
          >
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message Nova AI... (Shift+Enter for new line)"
              rows={1}
              className="w-full bg-transparent pl-5 pr-28 py-4 focus:outline-none placeholder:text-white/25 text-sm resize-none max-h-40 leading-relaxed"
              style={{ scrollbarWidth: "none" }}
              id="chat-input"
            />

            <div className="absolute right-3 bottom-3 flex items-center gap-2">
              <button className="p-2 text-white/30 hover:text-white/70 transition-colors rounded-xl hover:bg-white/5">
                <Paperclip className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsVoice(!isVoice)}
                className={`p-2 transition-colors rounded-xl hover:bg-white/5 ${isVoice ? "text-electric-blue" : "text-white/30 hover:text-white/70"}`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-xl bg-electric-blue text-white flex items-center justify-center hover:bg-electric-blue/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                id="send-btn"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          </div>
          <p className="text-center text-xs text-white/20 mt-3">
            Nova AI can make mistakes. Consider checking important information.
          </p>
        </div>
      </div>
    </div>
  );
}
