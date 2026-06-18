"use client";

import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  Navigation,
} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-900/20 to-charcoal-950" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold-500 text-sm font-poppins font-semibold tracking-[0.3em] uppercase mb-4"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            Visit Our <span className="text-gold-gradient">Showroom</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-20 h-0.5 bg-gold-500 mx-auto"
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-gold rounded-2xl p-6">
              <h3 className="font-playfair text-xl font-bold text-white mb-5">
                Royal Screen Decors
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-gold-500" />
                  </div>
                  <p className="font-poppins text-sm text-charcoal-200 leading-relaxed">
                    Opposite Vest Theatre,<br />
                    E 2nd Street, T Nagar,<br />
                    Buvaneswari Nagar,<br />
                    Pudukkottai, Tamil Nadu – 622001
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-gold-500" />
                  </div>
                  <a href="tel:+919876543210" className="font-poppins text-sm text-charcoal-200 hover:text-gold-500 transition-colors">
                    +91 98765 43210
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-gold-500" />
                  </div>
                  <a href="mailto:info@royalscreendecors.com" className="font-poppins text-sm text-charcoal-200 hover:text-gold-500 transition-colors">
                    info@royalscreendecors.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-gold-500" />
                  </div>
                  <p className="font-poppins text-sm text-charcoal-200">
                    Mon – Sat: 9:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons - stacked */}
            <div className="grid grid-cols-1 gap-3">
              <motion.a
                href="tel:+919876543210"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-gold-500 text-charcoal-950 font-poppins font-semibold text-sm rounded-xl hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </motion.a>

              <motion.a
                href="https://wa.me/919876543210?text=Hi%20Royal%20Screen%20Decors!%20I'm%20interested%20in%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-green-600 text-white font-poppins font-semibold text-sm rounded-xl hover:bg-green-500 transition-all shadow-lg shadow-green-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </motion.a>

              <motion.a
                href="https://maps.google.com/?q=Royal+Screen+Decors+Pudukkottai"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 glass text-gold-500 font-poppins font-semibold text-sm rounded-xl hover:bg-gold-500/10 transition-all border border-gold-500/20"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </motion.a>
            </div>
          </motion.div>

          {/* Right - Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 relative rounded-2xl overflow-hidden h-[420px] lg:h-full min-h-[400px] glass-gold"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.5!2d78.82!3d10.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDIyJzQ4LjAiTiA3OMKwNDknMTIuMCJF!5e0!3m2!1sen!2sin!4v1!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Royal Screen Decors Location"
              className="rounded-2xl"
            />

            <div className="absolute bottom-4 left-4 glass-gold rounded-xl p-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-charcoal-950" />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-xs text-white">
                    Royal Screen Decors
                  </h4>
                  <p className="text-[10px] text-charcoal-400">
                    Pudukkottai, Tamil Nadu
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
