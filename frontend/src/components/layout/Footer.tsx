"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig, restaurantInfo } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative overflow-hidden">
      <div className="gradient-brand">
        {/* Newsletter Section */}
        <div className="relative border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto text-center"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Stay in the Know
              </h2>
              <p className="text-white/60 mb-8 text-lg">
                Subscribe to receive exclusive offers, new menu previews, and event invitations.
              </p>
              {subscribed ? (
                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-gold-light text-lg font-medium"
                >
                  Thank you! You are now subscribed.
                </motion.p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-electric-500/50 focus:border-electric-500/50 transition-all"
                  />
                  <Button type="submit" variant="gold">
                    Subscribe
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-9 h-9">
                  <svg viewBox="0 0 40 40" className="w-full h-full">
                    <defs>
                      <linearGradient id="logoGradF" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4F8CFF" />
                        <stop offset="100%" stopColor="#7C3AED" />
                      </linearGradient>
                    </defs>
                    <text x="50%" y="55%" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="800" fill="url(#logoGradF)" fontFamily="Georgia">A</text>
                    <ellipse cx="20" cy="14" rx="16" ry="6" fill="none" stroke="url(#logoGradF)" strokeWidth="1.5" opacity="0.5" transform="rotate(-15 20 14)" />
                  </svg>
                </div>
                <div>
                  <span className="text-base font-bold text-white">{siteConfig.restaurantName}</span>
                  <span className="block text-[10px] text-white/40 tracking-widest uppercase">by Antigravity Software</span>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                {siteConfig.description}
              </p>
              <div className="flex gap-3">
                {[
                  { label: "Instagram", href: siteConfig.links.instagram },
                  { label: "Twitter", href: siteConfig.links.twitter },
                  { label: "Facebook", href: siteConfig.links.facebook },
                ].map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-electric-500/20 text-white/50 hover:text-electric-400 flex items-center justify-center transition-all duration-200"
                    aria-label={label}
                  >
                    <Globe size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { href: "/menu", label: "Our Menu" },
                  { href: "/reservation", label: "Reservations" },
                  { href: "/about", label: "About Us" },
                  { href: "/gallery", label: "Gallery" },
                  { href: "/blog", label: "Blog" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-white font-semibold mb-4">Hours</h3>
              <ul className="space-y-2.5">
                {Object.entries(restaurantInfo.hours).map(([day, hours]) => (
                  <li key={day} className="flex justify-between text-sm">
                    <span className="text-white/50 capitalize">{day}</span>
                    <span className="text-white/80">{hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-4">
                <li>
                  <a href={`tel:${restaurantInfo.phone}`} className="flex items-start gap-3 group">
                    <Phone size={16} className="text-electric-400 mt-0.5 shrink-0" />
                    <span className="text-white/70 group-hover:text-white text-sm transition-colors">{restaurantInfo.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${restaurantInfo.email}`} className="flex items-start gap-3 group">
                    <Mail size={16} className="text-electric-400 mt-0.5 shrink-0" />
                    <span className="text-white/70 group-hover:text-white text-sm transition-colors">{restaurantInfo.email}</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-electric-400 mt-0.5 shrink-0" />
                    <span className="text-white/70 text-sm">{restaurantInfo.address}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-xs">
              &copy; {new Date().getFullYear()} {siteConfig.restaurantName}. All rights reserved. Powered by{" "}
              <span className="text-electric-400 font-medium">{siteConfig.name}</span>
            </p>
            <div className="flex gap-6 text-xs text-white/40">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-electric-500/10 rounded-full blur-3xl pointer-events-none" />
    </footer>
  );
}
