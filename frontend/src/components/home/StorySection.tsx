"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Star, Users } from "lucide-react";
import { stats } from "@/lib/constants";
import { useEffect, useState } from "react";

function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const interval = 16;
    const increment = target / (duration / interval);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="text-center">
      <p className="text-3xl md:text-4xl font-bold text-gradient">{count.toLocaleString()}+</p>
      <p className="text-foreground/50 text-sm mt-1">{label}</p>
    </div>
  );
}

export function StorySection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span className="text-gold text-sm tracking-widest uppercase font-medium">Our Story</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3 mb-6">
            A Legacy of <span className="text-gradient">Culinary Excellence</span>
          </h2>
          <p className="text-foreground/60 leading-relaxed text-lg">
            Founded in 2010, Lumina was born from a vision to create extraordinary dining experiences
            where every meal becomes a cherished memory. What started as a intimate 30-seat restaurant
            has blossomed into one of the city&apos;s most celebrated dining destinations.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <AnimatedCounter target={stat.value} label={stat.label} />
            </motion.div>
          ))}
        </div>

        {/* Timeline preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              year: "2010",
              title: "The Beginning",
              desc: "Lumina opened its doors with a 30-seat dining room and a dream.",
              icon: Heart,
            },
            {
              year: "2018",
              title: "First Michelin Star",
              desc: "Recognized for culinary excellence and innovative seasonal menus.",
              icon: Star,
            },
            {
              year: "2024",
              title: "Global Recognition",
              desc: "Named among the world's top 100 restaurants by World Gourmet Summit.",
              icon: Sparkles,
            },
          ].map((item) => (
            <div key={item.year} className="glass-light dark:glass rounded-2xl p-6 border border-gray-200 dark:border-white/5">
              <item.icon size={20} className="text-electric-500 mb-3" />
              <p className="text-sm text-gold font-semibold mb-1">{item.year}</p>
              <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-foreground/50">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
