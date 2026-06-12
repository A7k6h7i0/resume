"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionTitle title="Education" />
      <div className="relative ml-2 border-l-2 border-[#eee] pl-8 md:ml-4">
        {education.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="relative mb-10 last:mb-0"
          >
            <div className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-white md:-left-[43px]">
              <GraduationCap size={10} className="text-primary" />
            </div>

            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              {item.years}
            </span>
            <h3 className="mb-1 text-lg font-medium text-[#333]">{item.name}</h3>
            <p className="text-sm text-[#888]">{item.place}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
