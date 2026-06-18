"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const categories = [
  "All",
  "Wallpapers",
  "PVC Panels",
  "Curtains",
  "Flooring",
  "Screens",
];

const galleryItems = [
  { src: "/images/wallpapers.png", category: "Wallpapers", title: "Luxury Floral Wallpaper" },
  { src: "/images/pvc-panels.png", category: "PVC Panels", title: "Geometric PVC Wall Panel" },
  { src: "/images/curtains.png", category: "Curtains", title: "Elegant Drapes & Curtains" },
  { src: "/images/wooden-flooring.png", category: "Flooring", title: "Premium Wooden Flooring" },
  { src: "/images/decorative-screens.png", category: "Screens", title: "CNC Decorative Screen" },
  { src: "/images/interior-decoration.png", category: "PVC Panels", title: "Complete Interior Setup" },
  { src: "/images/blinds.png", category: "Curtains", title: "Modern Window Blinds" },
  { src: "/images/artificial-grass.png", category: "Flooring", title: "Artificial Grass Terrace" },
  { src: "/images/hero-bg.png", category: "Screens", title: "Luxury Living Space" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-900/20 to-charcoal-950" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold-500 text-sm font-poppins font-semibold tracking-[0.3em] uppercase mb-4"
          >
            Our Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            Project <span className="text-gold-gradient">Gallery</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-20 h-0.5 bg-gold-500 mx-auto"
          />
        </div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-xs font-poppins font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gold-500 text-charcoal-950 shadow-lg shadow-gold-500/25"
                  : "glass text-charcoal-300 hover:text-gold-500"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Clean grid layout - 3 columns, uniform sizing */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.src + item.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group cursor-pointer relative rounded-xl overflow-hidden aspect-[4/3]"
                onClick={() => setLightboxIndex(galleryItems.indexOf(item))}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Info on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                  <span className="inline-block text-[9px] font-poppins font-medium px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/15 mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="font-playfair text-sm font-bold text-white">
                    {item.title}
                  </h3>
                </div>

                {/* Zoom icon */}
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-3 h-3 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={galleryItems.map((item) => ({ src: item.src, alt: item.title }))}
        styles={{ container: { backgroundColor: "rgba(8, 8, 8, 0.95)" } }}
      />
    </section>
  );
}
