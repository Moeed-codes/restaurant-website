"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock, Users, CheckCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

const occasions = [
  "Select Occasion",
  "Birthday",
  "Anniversary",
  "Business Meeting",
  "Date Night",
  "Family Dinner",
  "Graduation",
  "Other",
];

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM",
  "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
];

export default function ReservationPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    name: "",
    phone: "",
    email: "",
    specialRequests: "",
  });
  const [confirmed, setConfirmed] = useState(false);

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const canProceed = () => {
    if (step === 1) return form.date && form.time && form.guests;
    if (step === 2) return true;
    if (step === 3) return form.name && form.phone && form.email;
    return true;
  };

  const handleConfirm = () => {
    setConfirmed(true);
  };

  const steps = [
    { icon: CalendarDays, label: "Date & Time" },
    { icon: Users, label: "Details" },
    { icon: CheckCircle, label: "Confirm" },
  ];

  if (confirmed) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={36} className="text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-4">Reservation Confirmed! 🎉</h1>
          <div className="glass-light dark:glass rounded-2xl p-6 border border-gray-200 dark:border-white/5 space-y-2 text-left mb-6">
            <p className="text-sm text-foreground/60">Date: <span className="text-foreground font-medium">{form.date}</span></p>
            <p className="text-sm text-foreground/60">Time: <span className="text-foreground font-medium">{form.time}</span></p>
            <p className="text-sm text-foreground/60">Guests: <span className="text-foreground font-medium">{form.guests}</span></p>
            {form.occasion && (
              <p className="text-sm text-foreground/60">Occasion: <span className="text-foreground font-medium">{form.occasion}</span></p>
            )}
          </div>
          <p className="text-foreground/50 text-sm">A confirmation has been sent to {form.email}</p>
          <p className="text-foreground/40 text-xs mt-2">Powered by Antigravity Software</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden gradient-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-display font-bold text-white">
            Reserve a <span className="text-gradient-gold">Table</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/60 mt-4 text-lg">
            Book your dining experience at Lumina
          </motion.p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2">
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all",
                  step > i + 1
                    ? "gradient-accent text-white"
                    : step === i + 1
                    ? "bg-electric-500/10 text-electric-500 border border-electric-500/30"
                    : "glass-light dark:glass text-foreground/40 border border-gray-200 dark:border-white/5"
                )}
              >
                <s.icon size={14} />
                <span className="hidden sm:inline">{s.label}</span>
              </div>
              {i < steps.length - 1 && <ChevronRight size={16} className="text-foreground/20" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-6"
            >
              <div>
                <label className="text-sm font-medium text-foreground/80 block mb-2">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800/50 px-4 py-3.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-electric-500/30"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium text-foreground/80 block mb-2">Time</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      onClick={() => update("time", t)}
                      className={cn(
                        "py-2.5 rounded-xl text-sm border transition-all",
                        form.time === t
                          ? "bg-electric-500 text-white border-electric-500"
                          : "border-gray-200 dark:border-navy-700 text-foreground/60 hover:border-electric-500/30 hover:text-electric-400"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground/80 block mb-2">Number of Guests</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, "6+"].map((n) => (
                    <button
                      key={n}
                      onClick={() => update("guests", n.toString())}
                      className={cn(
                        "w-12 h-12 rounded-xl text-sm border transition-all",
                        form.guests === n.toString()
                          ? "bg-electric-500 text-white border-electric-500"
                          : "border-gray-200 dark:border-navy-700 text-foreground/60 hover:border-electric-500/30 hover:text-electric-400"
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={() => setStep(2)} disabled={!canProceed()} className="w-full">
                Continue <ChevronRight size={16} />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-6"
            >
              <div>
                <label className="text-sm font-medium text-foreground/80 block mb-2">Occasion (Optional)</label>
                <select
                  value={form.occasion}
                  onChange={(e) => update("occasion", e.target.value)}
                  className="w-full rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800/50 px-4 py-3.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-electric-500/30"
                >
                  {occasions.map((o) => (
                    <option key={o} value={o === "Select Occasion" ? "" : o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground/80 block mb-2">Special Requests (Optional)</label>
                <textarea
                  value={form.specialRequests}
                  onChange={(e) => update("specialRequests", e.target.value)}
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800/50 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-electric-500/30 resize-none"
                  placeholder="Allergies, seating preferences, celebrations..."
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
                <Button onClick={() => setStep(3)} disabled={!canProceed()} className="flex-[2]">
                  Continue <ChevronRight size={16} />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-6"
            >
              <Input label="Full Name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your full name" required />
              <Input label="Phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 (555) 000-0000" required />
              <Input label="Email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="your@email.com" required />

              {/* Summary */}
              <div className="glass-light dark:glass rounded-xl p-4 border border-gray-200 dark:border-white/5 space-y-1">
                <p className="text-sm text-foreground/60">{form.date} at {form.time} · {form.guests} {parseInt(form.guests) === 1 ? "guest" : "guests"}</p>
                {form.occasion && <p className="text-sm text-foreground/60">Occasion: {form.occasion}</p>}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
                <Button onClick={handleConfirm} disabled={!canProceed()} className="flex-[2]">
                  Confirm Reservation <CheckCircle size={16} />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
