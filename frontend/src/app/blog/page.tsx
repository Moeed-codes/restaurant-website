"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, User, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const categories = ["All", "Chef Articles", "Seasonal Menu", "Food Tips", "Recipes", "Events", "Restaurant News"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = blogPosts.filter((post) => {
    const matchCategory = activeCategory === "All" || post.category === activeCategory;
    const matchSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden gradient-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-display font-bold text-white">
            Our <span className="text-gradient-gold">Journal</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/60 mt-4 text-lg max-w-2xl mx-auto">
            Stories, recipes, and insights from the Lumina kitchen
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-28 space-y-6">
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/30" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search posts..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-navy-800/50 border border-gray-200 dark:border-navy-700 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-electric-500/30"
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Categories</h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                        activeCategory === cat
                          ? "bg-electric-500/10 text-electric-500 font-medium"
                          : "text-foreground/60 hover:text-foreground hover:bg-foreground/5"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Posts */}
          <div className="flex-1">
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group bg-white dark:bg-navy-800/30 rounded-2xl overflow-hidden border border-gray-200 dark:border-navy-700/50 hover:shadow-xl transition-all duration-300"
                >
                  <Link href={`/blog/${post.slug}`}>
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                  </Link>
                  <div className="p-5">
                    <Badge variant="blue" className="mb-3">{post.category}</Badge>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="font-semibold text-foreground group-hover:text-electric-400 transition-colors mb-2 line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-foreground/50 line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-foreground/40">
                      <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {post.readingTime} min</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-foreground/40 text-lg">No posts found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
