"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, Mail, MapPin, Phone, User, Globe, Briefcase } from "lucide-react";
import { profile } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

const infoItems = [
  { icon: User, label: "Age", value: `${profile.age} years old` },
  { icon: Globe, label: "Residence", value: profile.residence },
  { icon: MapPin, label: "Address", value: profile.address },
  { icon: Mail, label: "E-mail", value: profile.email },
  { icon: Phone, label: "Phone", value: profile.phone },
  { icon: Briefcase, label: "Freelance", value: profile.freelance },
];

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionTitle title="About Me" />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Profile images with hover swap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative mx-auto aspect-square max-w-[320px] overflow-hidden rounded-sm shadow-material-lg lg:mx-0"
        >
          <Image
            src={profile.profileImage}
            alt={profile.name}
            fill
            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
            unoptimized
          />
          <Image
            src={profile.hoverImage}
            alt={`${profile.name} alternate`}
            fill
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </motion.div>

        {/* Info */}
        <div>
          <div className="mb-6 grid gap-3 sm:grid-cols-2">
            {infoItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start gap-3 border-b border-[#eee] pb-3"
              >
                <item.icon size={18} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[#999]">
                    {item.label}
                  </span>
                  <span className="text-sm text-[#444]">{item.value}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-6 leading-relaxed text-[#666]"
          >
            {profile.about}
          </motion.p>

          <motion.a
            href={profile.cvUrl}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-white shadow-material transition-shadow hover:shadow-material-lg"
          >
            <Download size={16} />
            Download CV
          </motion.a>
        </div>
      </div>
    </SectionWrapper>
  );
}
