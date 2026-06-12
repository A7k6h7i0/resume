"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { busyDays } from "@/data/content";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function CalendarSection() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const isBusy = (day: number) => busyDays.includes(day);
  const isToday =
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  return (
    <SectionWrapper id="calendar">
      <SectionTitle title="Availability Calendar" />

      <div className="mx-auto max-w-md">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="rounded-full p-2 text-[#999] transition-colors hover:bg-[#f5f5f5] hover:text-primary"
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-base font-medium text-[#444]">
            {MONTHS[currentMonth]} {currentYear}
          </h3>
          <button
            onClick={nextMonth}
            className="rounded-full p-2 text-[#999] transition-colors hover:bg-[#f5f5f5] hover:text-primary"
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Day headers */}
        <div className="mb-2 grid grid-cols-7 gap-1">
          {DAYS.map((day) => (
            <div
              key={day}
              className="py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-[#999]"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const busy = isBusy(day);
            const todayMatch = isToday && day === today.getDate();

            return (
              <motion.button
                key={day}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative flex h-10 items-center justify-center rounded-full text-sm transition-colors",
                  todayMatch && "ring-2 ring-primary ring-offset-1",
                  busy
                    ? "bg-red-100 text-red-500 line-through"
                    : "text-[#555] hover:bg-primary/10 hover:text-primary"
                )}
                title={busy ? "Busy — unavailable" : "Available"}
              >
                {day}
              </motion.button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-[#999]">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary/20" />
            Available
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-100" />
            Busy
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-[#888]">
          I&apos;m currently available for freelance projects. Busy days are marked in red.
        </p>
      </div>
    </SectionWrapper>
  );
}
