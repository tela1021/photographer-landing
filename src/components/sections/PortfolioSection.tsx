"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { staggerContainer, fadeInUp } from "@/lib/animations";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  year: number;
  image: string;
}

interface PortfolioSectionProps {
  items?: PortfolioItem[];
}

const categories = ["All", "Portraits", "Nature", "Street", "Events", "Commercial"];

export function PortfolioSection({
  items = defaultItems,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = activeCategory === "All"
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <section ref={ref} id="portfolio" className="relative py-[var(--spacing-section)] px-[var(--spacing-container)]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-display font-black tracking-tight mb-4">
            PORTFOLIO
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-muted text-lg max-w-xl mx-auto">
            A curated selection of my finest work across genres
          </motion.p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              variants={fadeInUp}
              custom={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-accent text-bg"
                  : "bg-surface-elevated text-text-muted hover:text-text hover:bg-surface"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <LayoutGroup>
          <motion.div
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-lg"
                  onClick={() => setSelectedItem(item)}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={item.id.includes("tall") ? 900 : 400}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX0//Z"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <h3 className="text-white text-xl font-bold">{item.title}</h3>
                      <p className="text-white/60 text-sm">{item.category} — {item.year}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                width={1200}
                height={800}
                className="max-h-[90vh] w-auto object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                <h3 className="text-white text-2xl font-bold">{selectedItem.title}</h3>
                <p className="text-white/60">{selectedItem.category} — {selectedItem.year}</p>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl w-10 h-10 flex items-center justify-center"
                aria-label="Close lightbox"
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const defaultItems: PortfolioItem[] = [
  { id: "1", title: "Golden Hour Portrait", category: "Portraits", year: 2025, image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=900&fit=crop" },
  { id: "2", title: "Mountain Silence", category: "Nature", year: 2025, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop" },
  { id: "3-tall", title: "Tokyo Nights", category: "Street", year: 2024, image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=600&h=900&fit=crop" },
  { id: "4", title: "Wedding in Tuscany", category: "Events", year: 2025, image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop" },
  { id: "5", title: "Brand Campaign", category: "Commercial", year: 2024, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop" },
  { id: "6", title: "Intimate Moments", category: "Portraits", year: 2025, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=750&fit=crop" },
  { id: "7", title: "Ocean Dreams", category: "Nature", year: 2024, image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&h=400&fit=crop" },
  { id: "8-tall", title: "Urban Geometry", category: "Street", year: 2025, image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&h=900&fit=crop" },
  { id: "9", title: "Festival Energy", category: "Events", year: 2024, image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop" },
  { id: "10", title: "Product Elegance", category: "Commercial", year: 2025, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop" },
  { id: "11", title: "Raw Emotion", category: "Portraits", year: 2024, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=750&fit=crop" },
  { id: "12", title: "Forest Whispers", category: "Nature", year: 2025, image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=400&fit=crop" },
];
