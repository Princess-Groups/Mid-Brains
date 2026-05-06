import { motion } from "framer-motion";
import { UserCheck, UsersRound, Clock } from "lucide-react";

const highlights = [
  {
    icon: UserCheck,
    title: "1+1 Personal Attention",
    desc: "Every child gets dedicated one-on-one focus from our trainers — no child left behind.",
    emoji: "👩‍🏫",
  },
  {
    icon: UsersRound,
    title: "No Batch-Wise Classes",
    desc: "Truly individualized learning — your child progresses at their own pace, not the group's.",
    emoji: "🚫",
  },
  {
    icon: Clock,
    title: "Flexible Timing Available",
    desc: "Pick a schedule that fits your family — mornings, evenings or weekends, we adjust to you.",
    emoji: "⏰",
  },
];

export const Highlights = () => (
  <section id="highlights" className="relative py-16 md:py-20">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-12"
      >
        <p className="text-aqua font-display font-bold uppercase tracking-widest text-sm mb-3">
          ✨ What Makes Us Special
        </p>
        <h2 className="font-display font-bold text-white text-4xl md:text-5xl text-stroke-dark">
          Personal Care for <span className="text-aqua">Every Child</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative rounded-3xl p-7 border-2 border-white/40 shadow-card-soft overflow-hidden group"
              style={{
                background:
                  "linear-gradient(140deg, hsl(var(--brand-aqua) / 0.85) 0%, hsl(var(--brand-lime) / 0.85) 100%)",
              }}
            >
              <div className="absolute -top-8 -right-8 text-7xl opacity-20 group-hover:rotate-12 transition-transform">
                {h.emoji}
              </div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                className="relative w-16 h-16 rounded-2xl bg-white grid place-items-center shadow-cta mb-4"
              >
                <Icon className="w-8 h-8 text-red-brand" strokeWidth={2.5} />
              </motion.div>
              <h3 className="relative font-display font-bold text-white text-2xl mb-2 text-stroke-dark">
                {h.title}
              </h3>
              <p className="relative text-white/95 leading-relaxed font-medium">{h.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
