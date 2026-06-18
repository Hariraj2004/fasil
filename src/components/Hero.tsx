"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowDown, Sparkles } from "lucide-react";
import Image from "next/image";

const heroSlides = [
  {
    image: "/images/hero-bg.png",
    title: "Transforming Spaces",
    subtitle: "Into Masterpieces",
  },
  {
    image: "/images/interior-decoration.png",
    title: "Premium Interiors",
    subtitle: "Crafted With Passion",
  },
  {
    image: "/images/decorative-screens.png",
    title: "Elegant Designs",
    subtitle: "Timeless Beauty",
  },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!textRef.current) return;

    const tl = gsap.timeline();
    tl.fromTo(
      textRef.current.querySelectorAll(".hero-text"),
      { opacity: 0, y: 80, skewY: 3 },
      {
        opacity: 1,
        y: 0,
        skewY: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
      }
    );
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Slideshow */}
      {heroSlides.map((slide, index) => (
        <motion.div
          key={index}
          initial={false}
          animate={{
            opacity: currentSlide === index ? 1 : 0,
            scale: currentSlide === index ? 1 : 1.1,
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority={index === 0}
            quality={90}
          />
        </motion.div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/50 to-charcoal-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/60 to-transparent" />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold-500/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
              y: typeof window !== "undefined" ? window.innerHeight + 50 : 1080,
            }}
            animate={{
              y: -50,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center" ref={textRef}>
        <div className="text-center max-w-5xl px-4">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hero-text inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full glass-gold"
          >
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="text-sm font-poppins font-medium text-gold-400 tracking-wider uppercase">
              Premium Interior Solutions
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="hero-text font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-2">
            <span className="text-white block">
              {heroSlides[currentSlide].title}
            </span>
            <span className="text-gold-gradient block mt-2">
              {heroSlides[currentSlide].subtitle}
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            className="hero-text mt-8 text-lg md:text-xl text-charcoal-200 font-poppins font-light max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Premium Screen Decors & Interior Solutions in Pudukkottai, Tamil Nadu.
            Elevate your living spaces with elegance and sophistication.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero-text flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <motion.a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gold-500 text-charcoal-950 font-poppins font-semibold rounded-full overflow-hidden transition-all shadow-xl shadow-gold-500/25 hover:shadow-gold-500/40"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 font-poppins font-semibold text-gold-500 border-2 border-gold-500/30 rounded-full hover:bg-gold-500/10 transition-all"
            >
              Contact Us
            </motion.a>
          </motion.div>

          {/* Slide indicators */}
          <div className="flex justify-center gap-3 mt-12">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentSlide === index
                    ? "w-10 bg-gold-500"
                    : "w-4 bg-charcoal-400 hover:bg-gold-500/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gold-500/60 hover:text-gold-500 transition-colors cursor-pointer"
      >
        <span className="text-xs tracking-[0.3em] uppercase font-poppins">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
