"use client";

import { Menu, X } from "lucide-react";
import { profile } from "@/data/content";

interface MobileHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MobileHeader({ isOpen, onToggle }: MobileHeaderProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between bg-sidebar px-4 py-3 shadow-lg lg:hidden">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-primary">
          <img
            src={profile.profileImage}
            alt={profile.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">
            {profile.name}
          </p>
          <p className="text-[10px] uppercase tracking-widest text-white/50">
            {profile.title.split("&")[0].trim()}
          </p>
        </div>
      </div>
      <button
        onClick={onToggle}
        className="rounded-sm p-2 text-white transition-colors hover:bg-white/10"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}
