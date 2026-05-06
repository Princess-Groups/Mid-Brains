import { motion } from "framer-motion";
import {
  PenLine, BookOpen, Calculator, Bot, Laptop, Languages,
  Globe, BookMarked, Palette, Sun, PartyPopper, MessageCircle, Crown,
} from "lucide-react";

const classes = [
  { name: "Handwriting", emoji: "✍️", icon: PenLine, desc: "Beautiful, neat handwriting through fun guided practice." },
  { name: "Phonics", emoji: "🔤", icon: BookOpen, desc: "Master sounds & reading with playful phonics methods." },
  { name: "Abacus", emoji: "🧮", icon: Calculator, desc: "Lightning-fast mental math that boosts brain power." },
  { name: "Robotics", emoji: "🤖", icon: Bot, desc: "Build, code and bring smart robots to life." },
  { name: "Computer Class", emoji: "💻", icon: Laptop, desc: "Essential digital skills for tomorrow's leaders." },
  { name: "Spoken Hindi", emoji: "🗣️", icon: Languages, desc: "Confidently speak Hindi through interactive lessons." },
  { name: "Spoken English", emoji: "🌍", icon: Globe, desc: "Fluent, fearless English with daily conversation." },
  { name: "Tamil Class", emoji: "📖", icon: BookMarked, desc: "Read, write & love your mother tongue Tamil." },
  { name: "Drawing", emoji: "🎨", icon: Palette, desc: "Unleash creativity with sketching, color & art." },
  { name: "Kids Summer Class", emoji: "☀️", icon: Sun, desc: "Special holiday combo — fun-packed learning weeks." },
  { name: "Chess Class", emoji: "♟️", icon: Crown, desc: "Improves concentration, strategic thinking, and problem-solving skills in children." },
  { name: "Fun Activities", emoji: "🎉", icon: PartyPopper, desc: "Games, crafts & group play that build confidence." },
];

const waLink = (cls: string) =>
  `https://wa.me/919994165285?text=${encodeURIComponent(`Hi, I'm interested in ${cls} class`)}`;

export const Classes = () => (
  <section id="classes" className="relative py-20 md:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <p className="text-aqua font-display font-bold uppercase tracking-widest text-sm mb-3">Our Classes</p>
        <h2 className="font-display font-bold text-white text-4xl md:text-5xl text-stroke-dark">
          Pick a <span className="text-aqua">Super Skill</span> Adventure
        </h2>
        <p className="text-white/90 mt-4 text-lg">
          Eleven joyful programs designed to help every child shine.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {classes.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.article
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -8 }}
              className="shine tilt-hover gradient-card backdrop-blur-md border-2 border-white/30 rounded-3xl p-6 shadow-card-soft flex flex-col group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white grid place-items-center shadow-md group-hover:rotate-6 transition-transform">
                  <Icon className="w-7 h-7 text-red-brand" strokeWidth={2.5} />
                </div>
                <span className="text-3xl">{c.emoji}</span>
              </div>

              <h3 className="font-display font-bold text-aqua text-2xl mb-2">{c.name}</h3>
              <p className="text-white/95 text-sm leading-relaxed flex-1">{c.desc}</p>

              <a
                href={waLink(c.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 gradient-cta text-white font-display font-bold px-4 py-2.5 rounded-full text-sm shadow-cta hover:shadow-glow hover:scale-[1.03] transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Chat
              </a>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);
