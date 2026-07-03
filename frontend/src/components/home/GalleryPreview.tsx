"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { galleryImages } from "@/lib/constants";
import Link from "next/link";

export function GalleryPreview() {
  const preview = galleryImages.slice(0, 4);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <span className="text-gold text-sm tracking-widest uppercase font-medium">Gallery</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mt-3">
              A Visual <span className="text-gradient">Journey</span>
            </h2>
          </div>
          <Link href="/gallery" className="hidden sm:flex">
            <Button variant="outline" size="sm">
              View All <ArrowRight size={14} />
            </Button>
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
        {preview.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square overflow-hidden group cursor-pointer"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/40 transition-all duration-300 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                {img.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center sm:hidden">
        <Link href="/gallery">
          <Button variant="outline">View All Photos <ArrowRight size={14} /></Button>
        </Link>
      </div>
    </section>
  );
}
