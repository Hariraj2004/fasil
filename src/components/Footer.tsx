"use client";

import { motion } from "framer-motion";
import {
  Crown,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Globe,
  Share2,
  ArrowUp,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

const serviceLinks = [
  "PVC Panels",
  "Wallpapers",
  "Curtains",
  "Blinds",
  "Artificial Grass",
  "Wooden Flooring",
  "Decorative Screens",
  "Interior Solutions",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Top divider */}
      <div className="section-divider mb-20" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 to-charcoal-900/30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-8 h-8 text-gold-500" />
              <div>
                <span className="text-xl font-playfair font-bold text-gold-gradient block leading-tight">
                  Royal Screen
                </span>
                <span className="text-[10px] font-poppins tracking-[0.3em] text-gold-500/70 uppercase">
                  Decors
                </span>
              </div>
            </div>
            <p className="text-sm text-charcoal-400 font-poppins leading-relaxed mb-6">
              Pudukkottai&apos;s premier destination for premium interior solutions.
              Transforming spaces into masterpieces since our inception.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Share2 className="w-4 h-4" />, href: "#" },
                { icon: <Globe className="w-4 h-4" />, href: "#" },
                {
                  icon: <MessageCircle className="w-4 h-4" />,
                  href: "https://wa.me/919876543210",
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-charcoal-300 hover:text-gold-500 hover:border-gold-500/30 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-semibold text-white mb-6 text-sm tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm font-poppins text-charcoal-400 hover:text-gold-500 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/30 group-hover:bg-gold-500 transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-poppins font-semibold text-white mb-6 text-sm tracking-wider uppercase">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("services")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm font-poppins text-charcoal-400 hover:text-gold-500 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/30 group-hover:bg-gold-500 transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-poppins font-semibold text-white mb-6 text-sm tracking-wider uppercase">
              Contact
            </h3>
            <div className="space-y-4">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-sm font-poppins text-charcoal-400 hover:text-gold-500 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-500" />
                +91 98765 43210
              </a>
              <a
                href="mailto:info@royalscreendecors.com"
                className="flex items-center gap-3 text-sm font-poppins text-charcoal-400 hover:text-gold-500 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-500" />
                info@royalscreendecors.com
              </a>
              <div className="flex items-start gap-3 text-sm font-poppins text-charcoal-400">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>
                  Opp. Vest Theatre, E 2nd St,
                  <br />
                  Pudukkottai, TN – 622001
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider" />
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-sm text-charcoal-500 font-poppins">
            © {new Date().getFullYear()} Royal Screen Decors. All rights reserved.
          </p>
          <p className="text-xs text-charcoal-600 font-poppins">
            Crafted with ♥ in Pudukkottai
          </p>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-gold-500 text-charcoal-950 flex items-center justify-center shadow-xl shadow-gold-500/30 hover:bg-gold-400 transition-all"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
