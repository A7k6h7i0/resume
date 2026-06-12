"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { InterestsSection } from "@/components/sections/InterestsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ReferencesSection } from "@/components/sections/ReferencesSection";
import { StatisticsSection } from "@/components/sections/StatisticsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { CalendarSection } from "@/components/sections/CalendarSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { navItems } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = navItems.map((item) => item.id);
  const activeSection = useActiveSection(sectionIds);

  const handleNavClick = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen">
      <MobileHeader
        isOpen={mobileOpen}
        onToggle={() => setMobileOpen((prev) => !prev)}
      />

      <Sidebar
        activeSection={activeSection}
        onNavClick={handleNavClick}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <main className="min-h-screen pt-16 lg:ml-[280px] lg:pt-0">
        <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8 lg:px-8 lg:py-10">
          <AboutSection />
          <SkillsSection />
          <InterestsSection />
          <ServicesSection />
          <ExperienceSection />
          <EducationSection />
          <PortfolioSection />
          <ReferencesSection />
          <StatisticsSection />
          <BlogSection />
          <ClientsSection />
          <PricingSection />
          <CalendarSection />
          <ContactSection />

          {/* Footer */}
          <footer className="py-8 text-center text-xs uppercase tracking-widest text-[#999]">
            &copy; {new Date().getFullYear()} Alex Morgan. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}
