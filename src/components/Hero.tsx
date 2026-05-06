import { motion } from "framer-motion";
import { Sun, MessageCircle, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-kids.jpg";
import { FloatingShapes } from "./FloatingShapes";

const WA = "https://wa.me/919994165285";

export const Hero = () => (
  <section id="home" className="relative overflow-hidden pt-10 md:pt-16 pb-20">
    <FloatingShapes />

    <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center lg:text-left"
      >
        <motion.div
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full border border-white/30 mb-6"
        >
          <Sparkles className="w-4 h-4 text-red-brand" />
          <span className="text-white font-semibold text-sm">#1 Kids Learning Center in Coimbatore</span>
        </motion.div>

        <h1 className="font-display font-bold text-white text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-stroke-dark">
          Unlock Your Child's{" "}
          <span className="text-gradient-animate inline-block">Genius</span>{" "}
          Potential
        </h1>

        <p className="mt-6 text-white/95 text-xl md:text-2xl font-semibold">
          Midbrain Activation Institute — <span className="text-aqua">Coimbatore</span>
        </p>

        {/* Summer banner */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 relative overflow-hidden rounded-2xl p-[3px] bg-[linear-gradient(90deg,hsl(var(--brand-yellow)),hsl(var(--brand-red)),hsl(var(--brand-aqua)),hsl(var(--brand-yellow)))] bg-[length:200%_100%] animate-shimmer"
        >
          <div className="bg-brand-orange/90 backdrop-blur rounded-2xl px-5 py-4 flex items-center gap-3">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>
              <Sun className="w-7 h-7 text-red-brand" />
            </motion.div>
            <p className="text-white font-display font-bold text-base md:text-lg text-left">
              Summer Classes Going On — Get a <span className="text-aqua">FREE Trial Class</span> Now!
            </p>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <motion.a
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            href={WA + "?text=Hi,%20I'd%20like%20a%20FREE%20trial%20class!"}
            target="_blank"
            rel="noopener noreferrer"
            className="shine gradient-cta text-white font-display font-bold px-7 py-4 rounded-full shadow-cta hover:shadow-glow transition-shadow text-center animate-pulse-glow"
          >
            🎁 GET A FREE TRIAL CLASS
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/15 backdrop-blur border-2 border-white text-white font-display font-bold px-7 py-4 rounded-full hover:bg-white hover:text-brand-orange transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="absolute -inset-4 bg-gradient-to-tr from-[hsl(var(--brand-aqua))] via-[hsl(var(--brand-lime))] to-[hsl(var(--brand-yellow))] rounded-[2.5rem] blur-2xl opacity-50" />
        <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-card-soft">
          <img
            src={heroImg}
            alt="Happy diverse kids learning with abacus, books and robotics at Midbrain Activation Institute"
            width={1536}
            height={1024}
            className="w-full h-auto block"
          />
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-6 -left-6 bg-lime-brand text-white font-display font-bold px-4 py-3 rounded-2xl shadow-cta rotate-[-8deg]"
        >
          ⭐ 1000+ Happy Kids
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="absolute -bottom-5 -right-4 bg-[hsl(var(--brand-aqua))] text-[hsl(220,50%,12%)] font-display font-bold px-4 py-3 rounded-2xl shadow-card-soft rotate-[6deg]"
        >
          🎓 Certified Trainers
        </motion.div>
      </motion.div>
    </div>
  </section>
);
