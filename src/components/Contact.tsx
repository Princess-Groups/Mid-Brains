import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export const Contact = () => (
  <section id="contact" className="relative py-20 md:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <p className="text-aqua font-display font-bold uppercase tracking-widest text-sm mb-3">Get in Touch</p>
        <h2 className="font-display font-bold text-white text-4xl md:text-5xl text-stroke-dark">
          Visit Us or <span className="text-aqua">Say Hi</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-card backdrop-blur-md border-2 border-white/30 rounded-3xl p-8 shadow-card-soft flex flex-col"
        >
          <div className="space-y-6 flex-1">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white grid place-items-center shadow-md shrink-0">
                <MapPin className="w-6 h-6 text-red-brand" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-display font-bold text-aqua text-xl">Address</h3>
                <a
                  href="https://www.google.com/maps/dir//Mid+Brain+Activation+Institute+-+Abacus+%7C+Hand+writing+%7C+Tuition+%7C+Chess+%7C+Spell+Bee+%7C+Drawing+%7C+Robotics+%7C+Computer+class,+65,+opposite+to+Alvernia+School+65,+Kongu+Nagar,+Kallimadai,+Ramanathapuram,+Coimbatore,+Tamil+Nadu+641045/@8.2045364,77.2979777,2602m/data=!3m2!1e3!4b1!4m9!4m8!1m0!1m5!1m1!1s0x3ba859ddbc74844f:0x57784bb3450c7c91!2m2!1d77.0027476!2d10.9950408!3e3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/95 hover:text-aqua transition-colors block"
                >
                  65, Opposite to Alvernia School, Kongu Nagar, Kallimadai, Ramanathapuram, Coimbatore, Tamil Nadu 641045
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white grid place-items-center shadow-md shrink-0">
                <Phone className="w-6 h-6 text-red-brand" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-display font-bold text-aqua text-xl">Phone / WhatsApp</h3>
                <a href="tel:+919994165285" className="text-white/95 hover:text-aqua transition-colors">
                  +91 99941 65285
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="tel:+919994165285"
              className="gradient-cta text-white font-display font-bold px-5 py-4 rounded-full shadow-cta hover:shadow-glow transition-shadow flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" /> Call Now
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/919994165285"
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-cta text-white font-display font-bold px-5 py-4 rounded-full shadow-cta hover:shadow-glow transition-shadow flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Chat
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden border-4 border-white shadow-card-soft min-h-[360px]"
        >
          <iframe
            title="Midbrain Activation Institute location — Kallimadai, Ramanathapuram, Coimbatore"
            src="https://www.google.com/maps?q=Mid+Brain+Activation+Institute+65+Kongu+Nagar+Kallimadai+Ramanathapuram+Coimbatore+641045&output=embed"
            className="w-full h-full min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </div>
  </section>
);
