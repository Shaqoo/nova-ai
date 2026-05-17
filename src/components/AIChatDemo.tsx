"use client";
import { motion } from "framer-motion";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export function AIChatDemo() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I'm Nova AI. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (messages.length === 2 && messages[1].role === "user") {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { role: "assistant", text: "I can help with that! Here is a generated report based on your latest business metrics." }]);
      }, 2000);
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue) return;
    setMessages(prev => [...prev, { role: "user", text: inputValue }]);
    setInputValue("");
  };

  return (
    <section className="py-24 relative overflow-hidden bg-black/50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Experience the magic.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            A chat interface that feels alive.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl border-white/10 overflow-hidden flex h-[600px] shadow-2xl"
        >
          {/* Sidebar */}
          <div className="w-64 border-r border-white/5 bg-black/40 p-4 hidden md:flex flex-col">
            <button className="flex items-center gap-2 px-4 py-3 rounded-lg bg-electric-blue/20 text-electric-blue font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              New Chat
            </button>
            <div className="flex-1 space-y-2">
              <div className="px-4 py-2 rounded-lg bg-white/5 text-sm text-white/80 cursor-pointer">Q3 Financial Report</div>
              <div className="px-4 py-2 rounded-lg hover:bg-white/5 text-sm text-white/50 cursor-pointer transition-colors">Marketing Copy</div>
              <div className="px-4 py-2 rounded-lg hover:bg-white/5 text-sm text-white/50 cursor-pointer transition-colors">API Integration</div>
            </div>
          </div>

          {/* Main Chat */}
          <div className="flex-1 flex flex-col relative bg-black/20">
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {messages.map((msg, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-white/10" : "bg-gradient-to-tr from-electric-blue to-purple-accent"}`}>
                    {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`px-5 py-3 rounded-2xl max-w-[80%] ${msg.role === "user" ? "bg-white/10" : "glass border-electric-blue/20"}`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-electric-blue to-purple-accent flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="px-5 py-4 rounded-2xl glass border-electric-blue/20 flex gap-1 items-center">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-2 h-2 rounded-full bg-white/50" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 rounded-full bg-white/50" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 rounded-full bg-white/50" />
                  </div>
                </motion.div>
              )}
            </div>

            <div className="p-4 border-t border-white/5 bg-black/40 backdrop-blur-xl">
              <div className="relative max-w-3xl mx-auto">
                <input 
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask Nova AI anything..."
                  className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-electric-blue/50 focus:ring-1 focus:ring-electric-blue/50 transition-all placeholder:text-white/30"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-white/90 transition-colors"
                >
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
