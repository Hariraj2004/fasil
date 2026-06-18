"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "PVC Panels",
    description: "Waterproof, durable wall panels with stunning geometric patterns.",
    image: "/images/pvc-panels.png",
    features: ["Waterproof", "Easy Install"],
  },
  {
    title: "Wallpapers",
    description: "Curated luxury wallpapers from classic florals to modern geometrics.",
    image: "/images/wallpapers.png",
    features: ["500+ Designs", "Premium Quality"],
  },
  {
    title: "Curtains",
    description: "Elegant curtains from sheer delicacy to blackout luxury.",
    image: "/images/curtains.png",
    features: ["Premium Fabrics", "Custom Sizing"],
  },
  {
    title: "Blinds",
    description: "Roller, venetian and vertical blinds with precise light control.",
    image: "/images/blinds.png",
    features: ["Light Control", "Modern Design"],
  },
  {
    title: "Artificial Grass",
    description: "Premium synthetic turf for balconies, terraces and play areas.",
    image: "/images/artificial-grass.png",
    features: ["UV Resistant", "Zero Maintenance"],
  },
  {
    title: "Wooden Flooring",
    description: "Engineered wood, laminate, and SPC flooring solutions.",
    image: "/images/wooden-flooring.png",
    features: ["Durable", "Elegant"],
  },
  {
    title: "Decorative Screens",
    description: "CNC-cut partitions with artistic patterns and LED compatibility.",
    image: "/images/decorative-screens.png",
    features: ["CNC Cut", "LED Compatible"],
  },
  {
    title: "Interior Solutions",
    description: "Complete interior decoration from concept to execution.",
    image: "/images/interior-decoration.png",
    features: ["End-to-End", "Expert Design"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-900/20 to-charcoal-950" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold-500 text-sm font-poppins font-semibold tracking-[0.3em] uppercase mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            Products & <span className="text-gold-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-charcoal-400 font-poppins text-sm max-w-lg mx-auto"
          >
            Premium interior solutions designed to elevate every corner of your space.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-20 h-0.5 bg-gold-500 mx-auto mt-6"
          />
        </div>

        {/* Top row - 2 featured large cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {services.slice(0, 2).map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden card-hover"
            >
              <div className="relative glass rounded-2xl overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent" />
                  <div className="absolute inset-0 bg-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-playfair text-xl font-bold text-white group-hover:text-gold-500 transition-colors">
                      {service.title}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-charcoal-950 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-sm text-charcoal-400 font-poppins mb-3">
                    {service.description}
                  </p>
                  <div className="flex gap-2">
                    {service.features.map((f) => (
                      <span key={f} className="text-[10px] font-poppins font-medium px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-500 border border-gold-500/10">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom rows - 3 per row, smaller cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {services.slice(2).map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group relative rounded-2xl overflow-hidden card-hover"
            >
              <div className="relative glass rounded-2xl overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="font-playfair text-base font-bold text-white group-hover:text-gold-500 transition-colors">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gold-500/50 group-hover:text-gold-500 transition-colors" />
                  </div>
                  <p className="text-xs text-charcoal-400 font-poppins mb-3 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex gap-1.5">
                    {service.features.map((f) => (
                      <span key={f} className="text-[9px] font-poppins font-medium px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-500/80">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
