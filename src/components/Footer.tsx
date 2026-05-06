import { Facebook, Instagram, Youtube, Phone, MapPin, Sparkles } from "lucide-react";

export const Footer = () => (
  <footer className="relative bg-black/15 backdrop-blur-md border-t border-white/20 mt-10">
    <div className="container py-12 grid md:grid-cols-3 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-10 h-10 rounded-2xl gradient-cta grid place-items-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg">Midbrain Activation Institute</span>
        </div>
        <p className="text-white/85 text-sm">Helping kids discover their genius through joyful, activity-based learning.</p>
      </div>

      <div>
        <h4 className="font-display font-bold text-aqua text-lg mb-3">Contact</h4>
        <a
          href="https://www.google.com/maps/dir//Mid+Brain+Activation+Institute+-+Abacus+%7C+Hand+writing+%7C+Tuition+%7C+Chess+%7C+Spell+Bee+%7C+Drawing+%7C+Robotics+%7C+Computer+class,+65,+opposite+to+Alvernia+School+65,+Kongu+Nagar,+Kallimadai,+Ramanathapuram,+Coimbatore,+Tamil+Nadu+641045/@8.2045364,77.2979777,2602m/data=!3m2!1e3!4b1!4m9!4m8!1m0!1m5!1m1!1s0x3ba859ddbc74844f:0x57784bb3450c7c91!2m2!1d77.0027476!2d10.9950408!3e3"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/90 text-sm flex items-start gap-2 mb-2 hover:text-aqua transition"
        >
          <MapPin className="w-4 h-4 text-red-brand mt-0.5 shrink-0" /> 65, Opp. Alvernia School, Kongu Nagar, Kallimadai, Ramanathapuram, Coimbatore - 641045
        </a>
        <a href="tel:+919994165285" className="text-white/90 text-sm flex items-center gap-2 hover:text-aqua transition">
          <Phone className="w-4 h-4 text-red-brand" /> +91 99941 65285
        </a>
      </div>

      <div>
        <h4 className="font-display font-bold text-aqua text-lg mb-3">Follow Us</h4>
        <div className="flex gap-3">
          {[
            { Icon: Facebook, href: "https://www.facebook.com/share/1b32joRTFj/", label: "Facebook" },
            { Icon: Instagram, href: "https://www.instagram.com/midbrainactivationinstitute?igsh=MWxtbHBvazc4dmszcw==", label: "Instagram" },
            { Icon: Youtube, href: "#", label: "YouTube" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-full bg-white grid place-items-center shadow-md hover:scale-125 hover:bg-[hsl(var(--brand-aqua))] hover:text-white transition-all duration-300 group"
            >
              <Icon className="w-5 h-5 text-red-brand group-hover:text-white transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="border-t border-white/20 py-4 text-center text-white/80 text-sm">
      © {new Date().getFullYear()} Midbrain Activation Institute • Coimbatore. All rights reserved.
    </div>
  </footer>
);
