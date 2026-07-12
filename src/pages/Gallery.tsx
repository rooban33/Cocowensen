import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import { X } from "lucide-react";

import galleryPlantation from "@/assets/gallery-plantation.jpg";
import galleryProcessing from "@/assets/gallery-processing.jpg";
import galleryRawMaterials from "@/assets/gallery-raw-materials.jpg";
import galleryExport from "@/assets/gallery-export.jpg";
import cocoPeatImg from "@/assets/coco-peat-block.jpg";
import cocoFibreImg from "@/assets/coco-fibre.jpg";
import cocoChipsImg from "@/assets/coco-chips.jpg";
import growBagsImg from "@/assets/grow-bags.jpg";
import heroFarm from "@/assets/hero-coconut-farm.jpg";
import sustainabilityHero from "@/assets/sustainability-hero.jpg";

const images = [
  { src: galleryPlantation, alt: "Coconut plantation at sunset", category: "Plantations" },
  { src: galleryProcessing, alt: "Coconut processing facility", category: "Processing" },
  { src: galleryRawMaterials, alt: "Raw coconut husks", category: "Raw Materials" },
  { src: galleryExport, alt: "Packaged export products", category: "Export" },
  { src: cocoPeatImg, alt: "Coco peat block", category: "Products" },
  { src: cocoFibreImg, alt: "Coconut fibre", category: "Products" },
  { src: cocoChipsImg, alt: "Coco chips", category: "Products" },
  { src: growBagsImg, alt: "Grow bags", category: "Products" },
  { src: heroFarm, alt: "Aerial coconut farm", category: "Plantations" },
  { src: sustainabilityHero, alt: "Harvesting coconuts", category: "Plantations" },
];

const categories = ["All", ...Array.from(new Set(images.map((i) => i.category)))];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = selectedCategory === "All" ? images : images.filter((i) => i.category === selectedCategory);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-32 bg-coconut-gradient">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold text-primary-foreground"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-primary-foreground/80 mt-4 max-w-xl"
          >
            A visual journey through our plantations, processing, and products.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-section-alt sticky top-16 z-30">
        <div className="container mx-auto px-4 flex flex-wrap gap-3 justify-center">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all ${
                selectedCategory === c
                  ? "bg-primary text-primary-foreground shadow-organic"
                  : "bg-background text-foreground border border-border hover:border-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid cursor-pointer group"
                  onClick={() => setLightbox(i)}
                >
                  <div className="rounded-2xl overflow-hidden shadow-organic">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <p className="font-body text-xs text-muted-foreground mt-2 text-center">{img.alt}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-primary-foreground hover:scale-110 transition-transform"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={filtered[lightbox]?.src}
              alt={filtered[lightbox]?.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
