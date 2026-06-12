"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { references } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ReferencesSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % references.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + references.length) % references.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  const ref = references[current];

  return (
    <SectionWrapper id="references">
      <SectionTitle title="References" />

      <div className="relative mx-auto max-w-2xl py-4">
        <Quote size={40} className="mx-auto mb-6 text-primary/30" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="mb-8 text-lg italic leading-relaxed text-[#666] md:text-xl">
              &ldquo;{ref.quote}&rdquo;
            </p>

            <div className="flex flex-col items-center gap-3">
              <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-primary">
                <Image
                  src={ref.avatar}
                  alt={ref.author}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              </div>
              <div>
                <p className="font-medium text-[#444]">{ref.author}</p>
                <p className="text-sm text-[#999]">{ref.position}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="rounded-full p-2 text-[#999] transition-colors hover:bg-[#f5f5f5] hover:text-primary"
            aria-label="Previous reference"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {references.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all ${
                  index === current
                    ? "w-6 bg-primary"
                    : "w-2 bg-[#ddd] hover:bg-primary/50"
                }`}
                aria-label={`Go to reference ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="rounded-full p-2 text-[#999] transition-colors hover:bg-[#f5f5f5] hover:text-primary"
            aria-label="Next reference"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
