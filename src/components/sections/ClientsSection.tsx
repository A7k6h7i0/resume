"use client";

import { motion } from "framer-motion";
import { clients } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ClientsSection() {
  return (
    <SectionWrapper id="clients">
      <SectionTitle title="Clients" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
        {clients.map((client, index) => (
          <motion.div
            key={client.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.05 }}
            className="flex h-20 items-center justify-center rounded-sm border border-[#eee] bg-[#fafafa] transition-all hover:border-primary/30 hover:shadow-material"
          >
            <div className="text-center">
              <span className="block text-xl font-bold tracking-wider text-[#ccc] transition-colors hover:text-primary">
                {client.logo}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#bbb]">
                {client.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
