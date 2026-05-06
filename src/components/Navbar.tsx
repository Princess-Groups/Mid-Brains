import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#classes", label: "Classes" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => (
  <motion.header
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="sticky top-0 z-40 backdrop-blur-md bg-brand-orange/70 border-b border-white/20"
  >
    <nav className="container flex items-center justify-between py-3">
      <a href="#home" className="flex items-center gap-2 group">
        <div className="w-10 h-10 rounded-2xl gradient-cta grid place-items-center shadow-cta group-hover:rotate-12 transition-transform">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="font-display font-bold text-white text-lg">Midbrain Activation</div>
          <div className="text-aqua text-xs font-semibold">Institute • Coimbatore</div>
        </div>
      </a>

      <ul className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="font-display font-semibold text-white hover:text-aqua transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-[hsl(var(--brand-aqua))] hover:after:w-full after:transition-all"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="https://wa.me/919994165285?text=Hi,%20I'd%20like%20a%20FREE%20trial%20class!"
        target="_blank"
        rel="noopener noreferrer"
        className="gradient-cta text-white font-display font-bold px-5 py-2.5 rounded-full shadow-cta hover:scale-105 hover:shadow-glow transition-all duration-300 text-sm md:text-base"
      >
        Free Trial ✨
      </a>
    </nav>
  </motion.header>
);
