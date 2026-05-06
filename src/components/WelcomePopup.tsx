import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Gift, Sparkles, Star, MessageCircle, PartyPopper } from "lucide-react";

const WA = "https://wa.me/919994165285?text=Hi,%20I'd%20like%20a%20FREE%20trial%20class!";

export const WelcomePopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const close = () => setOpen(false);

  // Confetti particles
  const confetti = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 0.6,
    color: [
      "hsl(var(--brand-aqua))",
      "hsl(var(--brand-lime))",
      "hsl(var(--brand-yellow))",
      "hsl(var(--brand-red))",
    ][i % 4],
    size: 8 + Math.random() * 10,
  }));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] grid place-items-center px-4"
          aria-modal="true"
          role="dialog"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={close}
          />

          {/* Confetti */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {confetti.map((c) => (
              <motion.span
                key={c.id}
                initial={{ y: -40, opacity: 0, rotate: 0 }}
                animate={{ y: "110vh", opacity: [0, 1, 1, 0], rotate: 720 }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  delay: c.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute block rounded-sm"
                style={{
                  left: c.left,
                  width: c.size,
                  height: c.size,
                  backgroundColor: c.color,
                }}
              />
            ))}
          </div>

          {/* Card */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, y: 40, rotate: -3 }}
            animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
            exit={{ scale: 0.7, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="relative w-full max-w-md rounded-[2rem] p-[3px] bg-[linear-gradient(135deg,hsl(var(--brand-yellow)),hsl(var(--brand-red)),hsl(var(--brand-aqua)),hsl(var(--brand-lime)),hsl(var(--brand-yellow)))] bg-[length:300%_300%] animate-shimmer shadow-[0_30px_80px_-10px_hsl(20_80%_15%/0.6)]"
          >
            <div className="relative rounded-[1.85rem] overflow-hidden bg-[linear-gradient(160deg,hsl(24_100%_55%),hsl(36_100%_56%)_45%,hsl(48_100%_60%))] p-7 md:p-9">
              {/* Sparkle bursts */}
              <motion.div
                className="absolute top-4 left-6 text-aqua"
                animate={{ rotate: 360, scale: [1, 1.3, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="w-6 h-6" />
              </motion.div>
              <motion.div
                className="absolute bottom-4 right-8 text-white"
                animate={{ rotate: -360, scale: [1, 1.4, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <Star className="w-5 h-5 fill-white" />
              </motion.div>

              {/* Close */}
              <button
                onClick={close}
                aria-label="Close popup"
                className="absolute top-3 right-3 w-9 h-9 grid place-items-center rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur transition-all hover:rotate-90"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Bouncing gift */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 12 }}
                className="mx-auto w-20 h-20 rounded-3xl gradient-cta grid place-items-center shadow-cta mb-4"
              >
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-5, 5, -5] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                >
                  <Gift className="w-10 h-10 text-white" strokeWidth={2.5} />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-3 border border-white/30">
                  <PartyPopper className="w-4 h-4 text-aqua" />
                  <span className="text-white text-xs font-bold uppercase tracking-wider">
                    Limited Offer
                  </span>
                </div>

                <h3 className="font-display font-bold text-white text-3xl md:text-4xl text-stroke-dark leading-tight">
                  Welcome to <span className="text-aqua">Midbrain!</span>
                </h3>

                <p className="text-white/95 mt-3 text-base md:text-lg font-semibold">
                  🎁 Book a <span className="text-aqua">FREE Trial Class</span> today and let your child shine!
                </p>

                <p className="text-white/80 mt-2 text-sm">
                  Summer classes going on • 1+1 personal attention
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="mt-6 flex flex-col gap-3"
              >
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="gradient-cta text-white font-display font-bold px-6 py-3.5 rounded-full shadow-cta hover:shadow-glow transition-shadow text-center flex items-center justify-center gap-2 animate-pulse-glow"
                >
                  <MessageCircle className="w-5 h-5" />
                  Claim Free Trial on WhatsApp
                </motion.a>
                <button
                  onClick={close}
                  className="text-white/80 hover:text-white text-sm font-semibold underline-offset-4 hover:underline transition"
                >
                  Maybe later
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
