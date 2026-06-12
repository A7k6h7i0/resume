"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function BlogSection() {
  return (
    <SectionWrapper id="blog">
      <SectionTitle title="Blog" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="group overflow-hidden rounded-sm border border-[#eee] transition-shadow hover:shadow-material"
          >
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
            </div>
            <div className="p-5">
              <div className="mb-2 flex items-center gap-2 text-xs text-[#999]">
                <Calendar size={12} />
                {post.date}
              </div>
              <h3 className="mb-2 text-base font-medium text-[#333] transition-colors group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-[#888]">
                {post.excerpt}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:text-primary-dark"
              >
                Read More
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
