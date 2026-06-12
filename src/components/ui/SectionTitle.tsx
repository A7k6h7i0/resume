import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  className?: string;
}

export function SectionTitle({ title, className }: SectionTitleProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h2 className="relative inline-block text-xl font-light uppercase tracking-[0.2em] text-[#444] md:text-2xl">
        {title}
        <span className="absolute -bottom-2 left-0 h-0.5 w-12 bg-primary" />
      </h2>
    </div>
  );
}
