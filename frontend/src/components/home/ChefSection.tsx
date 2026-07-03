"use client";

import { motion } from "framer-motion";
import { Quote, Award } from "lucide-react";
import { chefInfo } from "@/lib/constants";

export function ChefSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-brand opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <img
                src={chefInfo.image}
                alt={chefInfo.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-4 -right-4 glass-dark rounded-2xl p-4 border border-white/10"
            >
              <div className="flex items-center gap-3">
                <Award size={24} className="text-gold" />
                <div>
                  <p className="text-white text-sm font-semibold">Michelin Star</p>
                  <p className="text-white/50 text-xs">2023 Award</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gold text-sm tracking-widest uppercase font-medium">Meet Our Chef</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
              {chefInfo.name}
            </h2>
            <p className="text-gold-light/80 font-medium mb-6">{chefInfo.title}</p>

            <div className="space-y-4">
              <Quote size={24} className="text-gold/50" />
              <p className="text-white/70 leading-relaxed text-lg">{chefInfo.bio}</p>
              <p className="text-white/70 leading-relaxed">
                <span className="text-gold font-medium">Signature Dish:</span> {chefInfo.signature}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { label: "Years Experience", value: "20+" },
                { label: "Awards", value: "12" },
                { label: "Michelin Stars", value: "2" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-bold text-gradient-gold">{stat.value}</p>
                  <p className="text-white/40 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
