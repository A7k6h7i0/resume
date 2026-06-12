"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Music,
  Plane,
  BookOpen,
  Coffee,
  Gamepad2,
} from "lucide-react";
import { interests } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

const iconMap: Record<string, React.ReactNode> = {
  camera: <Camera size={28} />,
  music: <Music size={28} />,
  plane: <Plane size={28} />,
  book: <BookOpen size={28} />,
  coffee: <Coffee size={28} />,
  gamepad: <Gamepad2 size={28} />,
};

export function InterestsSection() {
  return (
    <SectionWrapper id="interests">
      <SectionTitle title="Interests" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
        {interests.map((interest, index) => (
          <motion.div
            key={interest.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center gap-3 rounded-sm border border-[#eee] p-5 text-center transition-shadow hover:shadow-material"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              {iconMap[interest.icon]}
            </div>
            <span className="text-xs uppercase tracking-wider text-[#666]">
              {interest.label}
            </span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
