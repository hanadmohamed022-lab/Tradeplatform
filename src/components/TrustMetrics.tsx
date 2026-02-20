"use client";

import { useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Package, Users, Globe } from "lucide-react";

interface Metric {
  icon: React.ElementType;
  value: number;
  label: string;
  suffix?: string;
}

const metrics: Metric[] = [
  { icon: Building2, value: 500, label: "Verified Suppliers", suffix: "+" },
  { icon: Package, value: 10000, label: "Products Listed", suffix: "+" },
  { icon: Users, value: 2500, label: "Active Buyers", suffix: "+" },
  { icon: Globe, value: 50, label: "Countries", suffix: "+" },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl font-bold text-primary-navy">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function TrustMetrics() {
  return (
    <section className="bg-white border-y border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="rounded-xl bg-emerald-100 p-3">
                    <Icon className="size-6 text-emerald-600" strokeWidth={1.5} />
                  </div>
                </div>
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                <p className="text-slate-600 text-sm mt-2 font-medium">{metric.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
