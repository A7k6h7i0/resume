"use client";

import { statistics } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function StatisticsSection() {
  return (
    <SectionWrapper id="statistics">
      <SectionTitle title="Statistics" />
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {statistics.map((stat) => (
          <AnimatedCounter
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
