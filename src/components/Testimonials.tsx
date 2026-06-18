"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Pudukkottai",
    rating: 5,
    review:
      "Royal Screen Decors transformed my entire home with their beautiful PVC panels and wallpapers. The quality is outstanding and the installation was flawless!",
    service: "PVC Panels & Wallpapers",
  },
  {
    name: "Priya Shankar",
    location: "Pudukkottai",
    rating: 5,
    review:
      "Absolutely amazed by the curtains and blinds they installed. The fabric quality is premium and the designs are truly elegant. Best service!",
    service: "Curtains & Blinds",
  },
  {
    name: "Saravanan M",
    location: "Pudukkottai",
    rating: 5,
    review:
      "The decorative screens with LED backlighting create such a beautiful ambiance. Stunning CNC cut patterns. Worth every rupee!",
    service: "Decorative Screens",
  },
  {
    name: "Meenakshi R",
    location: "Pudukkottai",
    rating: 5,
    review:
      "Got wooden flooring for our entire house. Professional team, quick installation, and gorgeous results. Highly recommended!",
    service: "Wooden Flooring",
  },
  {
    name: "Karthik V",
    location: "Pudukkottai",
    rating: 5,
    review:
      "Installed artificial grass on my terrace — looks fantastic! Low maintenance, top-notch quality, and great customer service.",
    service: "Artificial Grass",
  },
  {
    name: "Lakshmi Devi",
    location: "Pudukkottai",
    rating: 5,
    review:
      "Complete interior decoration of our new house. From wallpapers to curtains, everything perfectly coordinated. Truly premium!",
    service: "Interior Solutions",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoScroll = () => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const stopAutoScroll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, []);

  const goTo = (index: number) => {
    stopAutoScroll();
    setCurrentIndex(index);
    startAutoScroll();
  };

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold-500 text-sm font-poppins font-semibold tracking-[0.3em] uppercase mb-4"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            What Our <span className="text-gold-gradient">Clients</span> Say
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-20 h-0.5 bg-gold-500 mx-auto"
          />
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          {/* Nav buttons */}
          <button
            onClick={() => goTo((currentIndex - 1 + testimonials.length) % testimonials.length)}
            className="absolute -left-2 md:-left-14 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-gold-500 hover:bg-gold-500/20 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => goTo((currentIndex + 1) % testimonials.length)}
            className="absolute -right-2 md:-right-14 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full glass-gold flex items-center justify-center text-gold-500 hover:bg-gold-500/20 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-gold rounded-2xl p-8 md:p-10 text-center relative"
          >
            <Quote className="absolute top-5 left-6 w-10 h-10 text-gold-500/10" />

            <div className="flex justify-center gap-0.5 mb-5">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
              ))}
            </div>

            <p className="text-base md:text-lg text-charcoal-100 font-poppins leading-relaxed mb-6 italic max-w-2xl mx-auto">
              &ldquo;{testimonials[currentIndex].review}&rdquo;
            </p>

            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full bg-gold-500/20 flex items-center justify-center mb-2">
                <span className="text-lg font-playfair font-bold text-gold-500">
                  {testimonials[currentIndex].name[0]}
                </span>
              </div>
              <h4 className="font-poppins font-semibold text-sm text-white">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-xs text-charcoal-500 font-poppins">
                {testimonials[currentIndex].location}
              </p>
              <span className="inline-block mt-2 text-[10px] font-poppins px-3 py-0.5 rounded-full bg-gold-500/10 text-gold-500/80">
                {testimonials[currentIndex].service}
              </span>
            </div>
          </motion.div>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentIndex === index
                    ? "w-6 bg-gold-500"
                    : "w-1.5 bg-charcoal-600 hover:bg-gold-500/40"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
