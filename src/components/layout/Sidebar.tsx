"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Share2,
  AtSign,
  Link2,
  CircleDot,
  Globe,
} from "lucide-react";
import { profile, socialLinks, navItems } from "@/data/content";
import { cn } from "@/lib/utils";

const socialIcons: Record<string, React.ReactNode> = {
  facebook: <Share2 size={16} />,
  twitter: <AtSign size={16} />,
  linkedin: <Link2 size={16} />,
  dribbble: <CircleDot size={16} />,
  behance: <Globe size={16} />,
};

interface SidebarProps {
  activeSection: string;
  onNavClick: (id: string) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({
  activeSection,
  onNavClick,
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  const handleClick = (id: string) => {
    onNavClick(id);
    onMobileClose?.();
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full w-[280px] flex-col bg-sidebar text-white transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Profile */}
        <div className="flex flex-col items-center px-6 pb-6 pt-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-5"
          >
            <div className="h-[120px] w-[120px] overflow-hidden rounded-full border-[3px] border-primary p-1">
              <Image
                src={profile.profileImage}
                alt={profile.name}
                width={120}
                height={120}
                className="h-full w-full rounded-full object-cover"
                unoptimized
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-1 text-center text-lg font-semibold uppercase tracking-wider"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-5 text-center text-xs uppercase tracking-widest text-white/60"
          >
            {profile.title}
          </motion.p>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex gap-3"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:bg-primary hover:text-white"
              >
                {socialIcons[link.icon]}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 pb-8 scrollbar-thin">
          <ul className="space-y-0.5">
            {navItems.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <button
                  onClick={() => handleClick(item.id)}
                  className={cn(
                    "relative w-full px-4 py-2.5 text-left text-[13px] uppercase tracking-wider transition-all duration-300",
                    activeSection === item.id
                      ? "bg-primary/20 text-primary before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-primary"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
