"use client";

import { motion } from "framer-motion";
import { Award, Heart, Target, Clock } from "lucide-react";
import { chefInfo, teamMembers, stats } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";

const timeline = [
  { year: "2010", event: "Lumina founded by Chef Marcus Blackwood in a intimate 30-seat space" },
  { year: "2013", event: "Expanded to 80 seats after critical acclaim from New York Times" },
  { year: "2016", event: "Opened second location in Brooklyn" },
  { year: "2018", event: "Awarded first Michelin Star" },
  { year: "2020", event: "Launched outdoor dining experience and at-home meal kits" },
  { year: "2022", event: "James Beard Award for Outstanding Restaurant" },
  { year: "2024", event: "Named Top 100 Restaurants Worldwide by World Gourmet Summit" },
];

const awards = [
  { title: "Michelin Star", year: "2023", description: "Awarded for culinary excellence and consistency" },
  { title: "James Beard Award", year: "2022", description: "Outstanding Restaurant in America" },
  { title: "World Gourmet Summit", year: "2024", description: "Top 100 Restaurants Worldwide" },
  { title: "Wine Spectator Award", year: "2023", description: "Best Wine Program in NYC" },
];

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden gradient-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-display font-bold text-white">
            Our <span className="text-gradient-gold">Story</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/60 mt-4 text-lg max-w-2xl mx-auto">
            A journey of passion, innovation, and culinary excellence since 2010
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Our Mission", desc: "To create unforgettable dining experiences that celebrate the art of gastronomy and the joy of shared meals." },
              { icon: Target, title: "Our Vision", desc: "To be recognized as a global leader in culinary innovation while staying true to our roots of warm hospitality." },
              { icon: Award, title: "Our Values", desc: "Excellence in every detail, from sourcing the finest ingredients to crafting impeccable service." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-light dark:glass rounded-2xl p-8 text-center border border-gray-200 dark:border-white/5"
              >
                <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-5">
                  <item.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef */}
      <section className="py-20 lg:py-28 gradient-brand/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <img src={chefInfo.image} alt={chefInfo.name} className="w-full h-full object-cover" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <Badge variant="gold" className="mb-4">Meet Our Chef</Badge>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-2">{chefInfo.name}</h2>
              <p className="text-gold-light/80 text-lg mb-6">{chefInfo.title}</p>
              <p className="text-white/70 leading-relaxed mb-6">{chefInfo.bio}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-dark rounded-xl p-4 border border-white/5">
                  <p className="text-sm text-white/50 mb-1">Experience</p>
                  <p className="text-xl font-bold text-gold-light">{chefInfo.experience}</p>
                </div>
                <div className="glass-dark rounded-xl p-4 border border-white/5">
                  <p className="text-sm text-white/50 mb-1">Awards</p>
                  <p className="text-xl font-bold text-gold-light">{chefInfo.awards.length}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {chefInfo.awards.map((a) => (
                  <Badge key={a} variant="gold">{a}</Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">Our <span className="text-gradient">Team</span></h2>
            <p className="text-foreground/60 mt-4">The passionate people behind every extraordinary meal</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <div className="relative w-48 h-48 mx-auto mb-5 rounded-2xl overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-gold font-medium">{member.role}</p>
                <p className="text-sm text-foreground/50 mt-2">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 gradient-brand/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Our <span className="text-gradient-gold">Journey</span></h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-electric-500 via-purple-accent to-transparent" />
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative pl-12 pb-10 last:pb-0"
              >
                <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full gradient-accent ring-4 ring-navy-900" />
                <div className="glass-dark rounded-xl p-5 border border-white/5">
                  <span className="text-gold font-bold text-sm">{t.year}</span>
                  <p className="text-white/80 mt-1">{t.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">Awards & <span className="text-gradient">Recognition</span></h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, i) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-light dark:glass rounded-2xl p-6 text-center border border-gray-200 dark:border-white/5"
              >
                <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4">
                  <Award size={24} className="text-navy-900" />
                </div>
                <h3 className="font-semibold text-foreground">{award.title}</h3>
                <p className="text-gold text-sm font-medium mt-1">{award.year}</p>
                <p className="text-sm text-foreground/50 mt-2">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
