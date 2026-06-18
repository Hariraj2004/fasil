"use client";

import { motion } from "framer-motion";
import { useGsapFadeIn } from "@/hooks/useAnimations";
import { Award, Shield, Gem } from "lucide-react";
import Image from "next/image";

export default function About() {
  const sectionRef = useGsapFadeIn();

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12" ref={sectionRef}>
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold-500 text-sm font-poppins font-semibold tracking-[0.3em] uppercase mb-4"
          >
            About Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Crafting <span className="text-gold-gradient">Excellence</span>
            <br />Since Day One
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-20 h-0.5 bg-gold-500 mx-auto"
          />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main large image */}
            <div className="relative h-[400px] rounded-2xl overflow-hidden group">
              <Image
                src="/images/interior-decoration.png"
                alt="Royal Screen Decors Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/50 to-transparent" />
            </div>

            {/* Two smaller images overlapping bottom */}
            <div className="flex gap-4 -mt-16 px-6 relative z-10">
              <div className="relative h-36 w-1/2 rounded-xl overflow-hidden group border-2 border-charcoal-900">
                <Image
                  src="/images/pvc-panels.png"
                  alt="PVC Panel Installation"
                  fill
                  sizes="25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="relative h-36 w-1/2 rounded-xl overflow-hidden group border-2 border-charcoal-900">
                <Image
                  src="/images/decorative-screens.png"
                  alt="Decorative Screens"
                  fill
                  sizes="25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute top-6 right-6 glass-gold rounded-2xl p-4 shadow-2xl z-20"
            >
              <div className="text-center">
                <span className="block text-2xl font-playfair font-bold text-gold-500">
                  500+
                </span>
                <span className="text-[10px] text-charcoal-200 font-poppins tracking-wider uppercase">
                  Happy Clients
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-base lg:text-lg text-charcoal-200 font-poppins leading-relaxed mb-6">
              <span className="text-gold-500 font-semibold">Royal Screen Decors</span> is
              Pudukkottai&apos;s most trusted destination for premium decorative solutions
              and interior transformations. We specialize in bringing elegance,
              sophistication, and modern aesthetics to every space we touch.
            </p>
            <p className="text-sm lg:text-base text-charcoal-400 font-poppins leading-relaxed mb-10">
              From exquisite PVC panels and designer wallpapers to luxurious curtains and
              innovative flooring solutions, we offer a comprehensive range of products
              that transform ordinary spaces into extraordinary living experiences. Our
              commitment to quality materials, expert craftsmanship, and customer
              satisfaction sets us apart.
            </p>

            {/* Feature Cards - horizontal row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: <Award className="w-5 h-5" />,
                  title: "Premium Quality",
                  desc: "Finest materials",
                },
                {
                  icon: <Shield className="w-5 h-5" />,
                  title: "Expert Install",
                  desc: "Pro craftsmen",
                },
                {
                  icon: <Gem className="w-5 h-5" />,
                  title: "Luxury Designs",
                  desc: "Curated range",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gold-500/10 text-gold-500 mb-2">
                    {item.icon}
                  </div>
                  <h3 className="font-poppins font-semibold text-xs mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-charcoal-500">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
