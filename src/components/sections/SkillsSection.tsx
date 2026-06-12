"use client";

import { skills } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionTitle title="Skills" />
      <div className="max-w-2xl">
        {skills.map((skill, index) => (
          <ProgressBar
            key={skill.name}
            name={skill.name}
            percent={skill.percent}
            delay={index * 0.1}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
