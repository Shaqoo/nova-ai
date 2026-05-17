"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Simple, transparent pricing.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Choose the plan that fits your needs. Scale effortlessly as you grow.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Starter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-2">Starter</h3>
            <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-white/50 font-normal">/mo</span></div>
            <p className="text-white/60 mb-8 h-12">Perfect for individuals just getting started with AI.</p>
            <ul className="space-y-4 mb-8">
              {['100 AI messages/mo', 'Basic document generation', 'Community support'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80">
                  <Check className="w-5 h-5 text-electric-blue shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-semibold transition-colors">
              Get Started
            </button>
          </motion.div>

          {/* Pro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass p-8 rounded-3xl border-electric-blue/50 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-blue to-purple-accent" />
            <div className="absolute inset-0 bg-gradient-to-b from-electric-blue/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold">Pro</h3>
                <span className="px-3 py-1 rounded-full bg-electric-blue/20 text-electric-blue text-xs font-bold uppercase tracking-wider">Most Popular</span>
              </div>
              <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-white/50 font-normal">/mo</span></div>
              <p className="text-white/60 mb-8 h-12">For power users who need advanced capabilities.</p>
              <ul className="space-y-4 mb-8">
                {['Unlimited AI messages', 'Advanced workflows', 'Custom AI models', 'Priority support'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <Check className="w-5 h-5 text-electric-blue shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-white text-black hover:bg-white/90 font-semibold transition-colors shadow-[0_0_20px_rgba(77,163,255,0.3)]">
                Upgrade to Pro
              </button>
            </div>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
            <div className="text-4xl font-bold mb-6">Custom</div>
            <p className="text-white/60 mb-8 h-12">For teams that need security, control, and scale.</p>
            <ul className="space-y-4 mb-8">
              {['Dedicated account manager', 'SSO & Advanced Security', 'Custom integrations', 'SLA'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80">
                  <Check className="w-5 h-5 text-electric-blue shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-semibold transition-colors">
              Contact Sales
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
