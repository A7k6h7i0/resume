"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Code,
  Smartphone,
  Megaphone,
  Video,
  Search,
} from "lucide-react";
import { services } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

const iconMap: Record<string, React.ReactNode> = {
  palette: <Palette size={32} />,
  code: <Code size={32} />,
  smartphone: <Smartphone size={32} />,
  megaphone: <Megaphone size={32} />,
  video: <Video size={32} />,
  search: <Search size={32} />,
};

export function ServicesSection() {
  return (
    <SectionWrapper id="services">
      <SectionTitle title="Services" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="group rounded-sm border border-[#eee] p-6 transition-all hover:border-primary/30 hover:shadow-material"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              {iconMap[service.icon]}
            </div>
            <h3 className="mb-2 text-base font-medium uppercase tracking-wider text-[#444]">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#888]">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
