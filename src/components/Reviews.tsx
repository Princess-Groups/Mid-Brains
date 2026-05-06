import { motion } from "framer-motion";
import { Star, MessageCircle, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ananthi M.",
    role: "Parent • Academic Mentoring",
    initials: "AM",
    text: "We appreciate your dedication, hard work, and commitment to your students. Your strict approach has greatly helped my son to improve academically and personally. Thank you for your guidance and support. We truly value your efforts.",
  },
  {
    name: "Happy Parent",
    role: "Parent • Sudha Mam's Class",
    initials: "SM",
    text: "Thanks to Sudha mam. The way of teaching to kids is amazing. I can see a lot of improvements in my kid. Very useful for all kids. Thanks for making him more active and taking care. Wishing you all success in future mam.",
  },
  {
    name: "Grateful Parent",
    role: "Parent • Memory Skills",
    initials: "GP",
    text: "Class was more interesting and effective. It helps to improve memory skills and child became more active. Teachers are very friendly with students and paying attention to each and every person individually. Very excellent institution.",
  },
  {
    name: "Priya R.",
    role: "Parent • Abacus",
    initials: "PR",
    text: "My son joined Abacus class here. We paid only for 3 months, but the institute allowed him to continue and complete advanced concepts which usually take 4 months. The mentor was very supportive and kind. Really happy with the teaching!",
  },
  {
    name: "Karthik S.",
    role: "Parent • Handwriting",
    initials: "KS",
    text: "Very good institute for kids learning. My child improved a lot in handwriting and confidence. Classes are fun and interactive.",
  },
  {
    name: "Divya M.",
    role: "Parent • Coimbatore",
    initials: "DM",
    text: "Best place for kids development in Coimbatore. Trainers are friendly and give personal attention to each child.",
  },
  {
    name: "Arun V.",
    role: "Parent • Summer Camp",
    initials: "AV",
    text: "Joined for summer classes. My kids enjoyed fun activities along with learning. Worth it!",
  },
  {
    name: "Lakshmi N.",
    role: "Parent • Spoken English",
    initials: "LN",
    text: "Spoken English class helped my child speak confidently. Teaching method is simple and effective.",
  },
];

const avatarGradients = [
  "from-[hsl(var(--brand-aqua))] to-[hsl(var(--brand-lime))]",
  "from-[hsl(var(--brand-yellow))] to-[hsl(var(--brand-orange))]",
  "from-[hsl(var(--brand-lime))] to-[hsl(var(--brand-aqua))]",
  "from-[hsl(var(--brand-red))] to-[hsl(var(--brand-yellow))]",
  "from-[hsl(var(--brand-aqua))] to-[hsl(var(--brand-orange))]",
];

export const Reviews = () => (
  <section id="reviews" className="relative py-20 md:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <p className="text-aqua font-display font-bold uppercase tracking-widest text-sm mb-3">
          ⭐ Reviews & Testimonials
        </p>
        <h2 className="font-display font-bold text-white text-4xl md:text-5xl text-stroke-dark">
          What Parents <span className="text-aqua">Say About Us</span>
        </h2>
        <div className="flex items-center justify-center gap-1 mt-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-6 h-6 fill-[hsl(var(--brand-yellow))] text-[hsl(var(--brand-yellow))]" />
          ))}
          <span className="ml-2 text-white font-display font-bold">5.0 from happy families</span>
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <motion.article
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="relative rounded-3xl p-7 shadow-card-soft border-2 border-white/60 flex flex-col"
            style={{
              background: "linear-gradient(160deg, hsl(48 100% 96%) 0%, hsl(48 100% 88%) 100%)",
            }}
          >
            <Quote
              className="absolute top-5 right-5 w-10 h-10 text-[hsl(var(--brand-aqua))]/30"
              strokeWidth={2.5}
            />

            <div className="flex items-center gap-1 mb-3" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star
                  key={s}
                  className="w-5 h-5 fill-[hsl(var(--brand-yellow))] text-[hsl(var(--brand-yellow))]"
                />
              ))}
            </div>

            <p className="text-[hsl(20_50%_18%)] leading-relaxed flex-1 mb-6">
              "{r.text}"
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-[hsl(var(--brand-orange))]/20">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarGradients[i % avatarGradients.length]} grid place-items-center text-white font-display font-bold shadow-md ring-2 ring-white`}
              >
                {r.initials}
              </div>
              <div>
                <div className="font-display font-bold text-[hsl(20_60%_20%)]">{r.name}</div>
                <div className="text-xs font-semibold text-[hsl(var(--brand-orange))]">{r.role}</div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14 text-center"
      >
        <p className="text-white/95 font-display text-lg mb-5">
          Want to share your experience or ask our happy parents?
        </p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          href="https://wa.me/919994165285?text=Hi,%20I'd%20like%20to%20know%20more%20about%20your%20classes!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 gradient-cta text-white font-display font-bold px-8 py-4 rounded-full shadow-cta hover:shadow-glow transition-shadow text-lg"
        >
          <MessageCircle className="w-6 h-6" />
          Chat with Us on WhatsApp
        </motion.a>
      </motion.div>
    </div>
  </section>
);
