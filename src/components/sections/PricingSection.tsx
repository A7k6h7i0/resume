"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricingPlans } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <SectionWrapper id="pricing">
      <SectionTitle title="Pricing" />
      <div className="grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan, index) => (
          <motion.div
            key={plan.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className={cn(
              "relative rounded-sm border p-6 transition-all md:p-8",
              plan.primary
                ? "border-primary bg-primary text-white shadow-material-lg scale-[1.02]"
                : "border-[#eee] hover:shadow-material"
            )}
          >
            {plan.badge && (
              <span className="absolute -top-3 right-4 rounded-sm bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                {plan.badge}
              </span>
            )}

            <h3
              className={cn(
                "mb-4 text-sm font-medium uppercase tracking-wider",
                plan.primary ? "text-white/80" : "text-[#888]"
              )}
            >
              {plan.title}
            </h3>

            <div className="mb-4">
              <span className="text-4xl font-light">{plan.primaryPrice}</span>
              <span
                className={cn(
                  "text-sm",
                  plan.primary ? "text-white/60" : "text-[#999]"
                )}
              >
                {plan.secondaryPrice}
              </span>
            </div>

            <p
              className={cn(
                "mb-6 text-sm",
                plan.primary ? "text-white/70" : "text-[#888]"
              )}
            >
              {plan.description}
            </p>

            <ul className="mb-8 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <Check
                    size={16}
                    className={plan.primary ? "text-white" : "text-primary"}
                  />
                  <span className={plan.primary ? "text-white/90" : "text-[#666]"}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <button
              className={cn(
                "w-full rounded-sm py-3 text-xs font-medium uppercase tracking-wider transition-all",
                plan.primary
                  ? "bg-white text-primary hover:bg-white/90"
                  : "bg-primary text-white hover:bg-primary-dark"
              )}
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
