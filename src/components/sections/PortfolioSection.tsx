"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import {
  portfolioCategories,
  portfolioItems,
} from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <SectionWrapper id="portfolio">
      <SectionTitle title="Portfolio" />

      {/* Filter tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {portfolioCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-sm px-4 py-2 text-xs uppercase tracking-wider transition-all",
              activeCategory === category
                ? "bg-primary text-white shadow-material"
                : "bg-[#f5f5f5] text-[#888] hover:bg-[#eee] hover:text-[#555]"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-sm"
              onClick={() =>
                setLightboxIndex(
                  portfolioItems.findIndex((p) => p.id === item.id)
                )
              }
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/0 transition-all duration-300 group-hover:bg-primary/80">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="translate-y-4 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <ZoomIn size={28} className="mx-auto mb-2 text-white" />
                  <h3 className="text-sm font-medium uppercase tracking-wider text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/80">{item.category}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {lightboxIndex !== null && (
        <Lightbox
          items={portfolioItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </SectionWrapper>
  );
}
