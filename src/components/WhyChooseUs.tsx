"use client";

import { motion } from "framer-motion";
import { useCounter } from "@/hooks/useAnimations";
import { Users, Gem, Wrench, IndianRupee } from "lucide-react";

const stats = [
  {
    icon: <Users className="w-7 h-7" />,
    value: 500,
    suffix: "+",
    label: "Happy Customers",
  },
  {
    icon: <Gem className="w-7 h-7" />,
    value: 100,
    suffix: "%",
    label: "Premium Materials",
  },
  {
    icon: <Wrench className="w-7 h-7" />,
    value: 1000,
    suffix: "+",
    label: "Expert Installations",
  },
  {
    icon: <IndianRupee className="w-7 h-7" />,
    value: 100,
    suffix: "%",
    label: "Affordable Pricing",
  },
];

function CounterCard({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const { count, ref } = useCounter(stat.value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold-500/10 text-gold-500 mb-4">
        {stat.icon}
      </div>
      <div className="font-playfair text-3xl md:text-4xl font-bold text-gold-gradient mb-1">
        {count}{stat.suffix}
      </div>
      <p className="text-sm font-poppins font-medium text-charcoal-200">
        {stat.label}
      </p>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Compact glass container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-gold rounded-3xl py-14 px-8"
        >
          <div className="text-center mb-12">
            <span className="text-gold-500 text-xs font-poppins font-semibold tracking-[0.3em] uppercase mb-3 block">
              Why Choose Us
            </span>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold">
              Numbers That <span className="text-gold-gradient">Speak</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <CounterCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
