"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <SectionTitle title="Experience" />
      <div className="relative ml-2 border-l-2 border-[#eee] pl-8 md:ml-4">
        {experience.map((item, index) => (
          <motion.div
            key={item.position + item.workplace}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="relative mb-10 last:mb-0"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-white md:-left-[43px]">
              <div className="h-2 w-2 rounded-full bg-primary" />
            </div>

            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              {item.years}
            </span>
            <h3 className="mb-1 text-lg font-medium text-[#333]">
              {item.position}
            </h3>
            <p className="mb-2 text-sm font-medium text-[#888]">
              {item.workplace}
            </p>
            <p className="text-sm leading-relaxed text-[#777]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
