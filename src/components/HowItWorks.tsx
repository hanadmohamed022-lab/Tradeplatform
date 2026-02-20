"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, MessageSquare, Handshake } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up as a buyer or supplier in minutes",
  },
  {
    icon: Search,
    title: "Browse & Discover",
    description: "Explore verified suppliers and products",
  },
  {
    icon: MessageSquare,
    title: "Connect Directly",
    description: "Message suppliers and start conversations",
  },
  {
    icon: Handshake,
    title: "Trade with Confidence",
    description: "Build lasting business relationships",
  },
];

export function HowItWorks() {
  return (
    <section className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-primary-navy mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get started in four simple steps and start trading today
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-200 mb-4">
                  <Icon className="size-8 text-emerald-600" strokeWidth={1.5} />
                </div>
                <div className="inline-flex items-center justify-center size-8 rounded-full bg-emerald-600 text-white font-bold text-sm mb-4">
                  {index + 1}
                </div>
                <h3 className="font-bold text-xl text-primary-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
