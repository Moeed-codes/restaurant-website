"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ChevronDown, Phone, CalendarDays } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { siteConfig, restaurantInfo } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
        scrolled
          ? "glass-dark shadow-lg shadow-navy-900/20"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F8CFF" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
                <text x="50%" y="55%" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="800" fill="url(#logoGrad)" fontFamily="Georgia">A</text>
                <ellipse cx="20" cy="14" rx="16" ry="6" fill="none" stroke="url(#logoGrad)" strokeWidth="1.5" opacity="0.5" transform="rotate(-15 20 14)" />
                <ellipse cx="20" cy="14" rx="16" ry="6" fill="none" stroke="#7C3AED" strokeWidth="0.8" opacity="0.3" transform="rotate(15 20 14)" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="text-sm font-bold tracking-tight text-foreground">{siteConfig.restaurantName}</span>
              <span className="block text-[10px] text-foreground/40 tracking-widest uppercase">by Antigravity Software</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-foreground/70 hover:text-foreground rounded-xl hover:bg-white/5 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-xl text-foreground/60 hover:text-foreground hover:bg-foreground/5 transition-all"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            <a href="tel:+12125550189" className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-foreground/70 hover:text-foreground rounded-xl hover:bg-foreground/5 transition-all">
              <Phone size={14} />
              <span>{restaurantInfo.phone}</span>
            </a>

            <Link href="/reservation">
              <Button size="sm" className="hidden sm:flex">
                <CalendarDays size={16} />
                Reserve
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl text-foreground/60 hover:text-foreground hover:bg-foreground/5 transition-all"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden glass-dark border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-sm text-foreground/70 hover:text-foreground rounded-xl hover:bg-white/5 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 space-y-2">
                <Link href="/reservation" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full">Reserve a Table</Button>
                </Link>
                <a href="tel:+12125550189" className="block text-center text-sm text-foreground/50 py-2">
                  {restaurantInfo.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
