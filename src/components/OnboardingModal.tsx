"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MessageSquare, Zap, Check, ArrowRight, X } from "lucide-react";

const steps = [
  {
    icon: Sparkles,
    title: "Welcome to Nova AI",
    description: "Your intelligent workspace is ready. Let's get you set up in just a few steps.",
    color: "from-electric-blue to-purple-accent",
  },
  {
    icon: MessageSquare,
    title: "Chat with your AI",
    description: "Ask anything, brainstorm ideas, draft content, or analyze data — all in one conversation.",
    color: "from-purple-accent to-pink-500",
  },
  {
    icon: Zap,
    title: "Automate your workflows",
    description: "Connect triggers, AI prompts, and actions to build powerful automations without code.",
    color: "from-electric-blue to-cyan-400",
  },
];

export function OnboardingModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem("nova-onboarded");
    if (!seen) {
      setTimeout(() => setOpen(true), 1200);
    }
  }, []);

  const dismiss = () => {
    setOpen(false);
    localStorage.setItem("nova-onboarded", "1");
  };

  const next = () => {
    if (step < steps.length - 1) setStep(s => s + 1);
    else dismiss();
  };

  const current = steps[step];
  const Icon = current.icon;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center px-4"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={dismiss} />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md glass rounded-3xl overflow-hidden border border-white/10"
            style={{ boxShadow: "0 0 80px rgba(77,163,255,0.2)" }}
          >
            {/* Glow orb */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br ${current.color} rounded-full blur-3xl opacity-30`} />

            <button
              onClick={dismiss}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors text-white/40 z-10"
              id="onboarding-close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative z-10 p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="text-center"
                >
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold mb-3">{current.title}</h2>
                  <p className="text-white/60 leading-relaxed">{current.description}</p>
                </motion.div>
              </AnimatePresence>

              {/* Step indicators */}
              <div className="flex items-center justify-center gap-2 mt-8 mb-8">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setStep(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === step ? "bg-electric-blue w-8" : "bg-white/20 w-2"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                id="onboarding-next"
                className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${current.color} text-white hover:opacity-90 transition-opacity`}
              >
                {step < steps.length - 1 ? (
                  <>Next <ArrowRight className="w-4 h-4" /></>
                ) : (
                  <>Get Started <Check className="w-4 h-4" /></>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
