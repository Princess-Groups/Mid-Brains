import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => (
  <motion.a
    initial={{ scale: 0, rotate: -180 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ delay: 1, type: "spring", stiffness: 200 }}
    whileHover={{ scale: 1.12 }}
    whileTap={{ scale: 0.92 }}
    href="https://wa.me/919994165285"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full gradient-cta grid place-items-center shadow-cta animate-pulse-glow"
  >
    <MessageCircle className="w-8 h-8 text-white" strokeWidth={2.5} />
  </motion.a>
);
