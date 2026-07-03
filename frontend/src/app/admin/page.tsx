"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3, CalendarDays, UtensilsCrossed, Users, Star,
  FileText, Image, MessageSquare, Tag, Settings, TrendingUp,
  Clock, DollarSign, ShoppingBag
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", active: true },
  { icon: CalendarDays, label: "Reservations" },
  { icon: UtensilsCrossed, label: "Menu" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: Users, label: "Customers" },
  { icon: FileText, label: "Blog Posts" },
  { icon: Image, label: "Gallery" },
  { icon: Star, label: "Reviews" },
  { icon: Tag, label: "Promotions" },
  { icon: Settings, label: "Settings" },
];

const stats = [
  { icon: CalendarDays, label: "Today's Reservations", value: "12", change: "+3", positive: true },
  { icon: Users, label: "Total Customers", value: "1,847", change: "+12%", positive: true },
  { icon: DollarSign, label: "Revenue Today", value: "$8,240", change: "+18%", positive: true },
  { icon: Star, label: "Avg. Rating", value: "4.8", change: "+0.2", positive: true },
];

const recentReservations = [
  { name: "Sarah Johnson", guests: 4, time: "7:00 PM", status: "confirmed" },
  { name: "Michael Chen", guests: 2, time: "8:30 PM", status: "pending" },
  { name: "Emily Davis", guests: 6, time: "6:00 PM", status: "confirmed" },
  { name: "Robert Wilson", guests: 3, time: "7:30 PM", status: "cancelled" },
  { name: "Lisa Anderson", guests: 5, time: "9:00 PM", status: "confirmed" },
];

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-navy-900 flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white dark:bg-navy-800 border-r border-gray-200 dark:border-navy-700 transition-transform lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-gray-200 dark:border-navy-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <defs>
                  <linearGradient id="aL" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F8CFF" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
                <text x="50%" y="55%" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="800" fill="url(#aL)" fontFamily="Georgia">A</text>
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Antigravity</p>
              <p className="text-[10px] text-foreground/40">Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all",
                item.active
                  ? "bg-electric-500/10 text-electric-500 font-medium"
                  : "text-foreground/50 hover:text-foreground hover:bg-foreground/5"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-navy-700">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full gradient-accent flex items-center justify-center text-white text-xs font-bold">A</div>
            <div>
              <p className="text-sm font-medium text-foreground">Admin</p>
              <p className="text-xs text-foreground/40">admin@lumina.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md border-b border-gray-200 dark:border-navy-700">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-foreground/5 text-foreground/50"
            >
              <BarChart3 size={20} />
            </button>
            <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
            <div className="flex items-center gap-3">
              <span className="text-xs text-foreground/40 flex items-center gap-1">
                <Clock size={12} /> Last updated: just now
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-navy-800 rounded-2xl p-5 border border-gray-200 dark:border-navy-700"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-electric-500/10 flex items-center justify-center">
                    <stat.icon size={18} className="text-electric-500" />
                  </div>
                  <span className={cn(
                    "text-xs font-medium px-2 py-0.5 rounded-full",
                    stat.positive ? "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400" : "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400"
                  )}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-foreground/40 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Chart Placeholder */}
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 border border-gray-200 dark:border-navy-700">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-electric-500" />
                Weekly Reservations
              </h3>
              <div className="h-48 flex items-end gap-3">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full rounded-lg gradient-accent"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-[10px] text-foreground/40">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Reservations */}
            <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 border border-gray-200 dark:border-navy-700">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <CalendarDays size={16} className="text-electric-500" />
                Recent Reservations
              </h3>
              <div className="space-y-3">
                {recentReservations.map((r, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-navy-700/50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-foreground">{r.name}</p>
                      <p className="text-xs text-foreground/40">{r.guests} guests · {r.time}</p>
                    </div>
                    <span className={cn(
                      "text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider",
                      r.status === "confirmed" ? "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400" :
                      r.status === "pending" ? "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400" :
                      "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400"
                    )}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Antigravity Branding */}
          <div className="text-center py-6">
            <p className="text-xs text-foreground/30">
              Powered by <span className="text-electric-500 font-medium">Antigravity Software</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
