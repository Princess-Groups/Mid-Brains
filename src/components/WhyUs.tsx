import { motion } from "framer-motion";
import { GraduationCap, Users, Activity, Gift } from "lucide-react";

const features = [
  { icon: GraduationCap, title: "Certified Trainers", desc: "Experienced, kid-loving educators who bring out the best." },
  { icon: Users, title: "Small Batches", desc: "Personal attention for every child — no one left behind." },
  { icon: Activity, title: "Activity-Based Learning", desc: "Hands-on, playful methods that make learning stick." },
  { icon: Gift, title: "Free Trial Class", desc: "Try a full class on us — no strings, just smiles." },
];

export const WhyUs = () => (
  <section id="about" className="relative py-20 md:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <p className="text-aqua font-display font-bold uppercase tracking-widest text-sm mb-3">Why Parents Love Us</p>
        <h2 className="font-display font-bold text-white text-4xl md:text-5xl text-stroke-dark">
          Built for <span className="text-aqua">Brilliant</span> Little Minds
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="gradient-card backdrop-blur-md border-2 border-white/30 rounded-3xl p-7 text-center shadow-card-soft"
            >
              <div className="mx-auto w-16 h-16 rounded-2xl bg-white grid place-items-center shadow-md mb-4">
                <Icon className="w-8 h-8 text-red-brand" strokeWidth={2.5} />
              </div>
              <h3 className="font-display font-bold text-aqua text-xl mb-2">{f.title}</h3>
              <p className="text-white/95 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
