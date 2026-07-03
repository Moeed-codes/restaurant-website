"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { menuItems } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export function SpecialsSection() {
  const specials = menuItems.filter((i) => i.isSpecial && i.isAvailable).slice(0, 4);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-gold" />
              <span className="text-gold text-sm font-medium tracking-widest uppercase">Chef&apos;s Selection</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
              Today&apos;s <span className="text-gradient">Specials</span>
            </h2>
          </div>
          <Link href="/menu" className="hidden sm:flex items-center gap-1 text-sm text-foreground/60 hover:text-foreground transition-colors">
            View Full Menu <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card variant="glass" className="group p-0 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="gold">Chef&apos;s Special</Badge>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="text-white font-bold text-lg">{formatPrice(item.price)}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-foreground mb-1">{item.name}</h3>
                  <p className="text-sm text-foreground/50 line-clamp-2">{item.description}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xs text-foreground/40">{item.calories} cal</span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 3 }).map((_, j) => (
                        <span
                          key={j}
                          className={`text-xs ${j < item.spiceLevel ? "text-red-400" : "text-foreground/10"}`}
                        >
                          🌶️
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/menu">
            <Button variant="outline">View Full Menu <ArrowRight size={14} /></Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
