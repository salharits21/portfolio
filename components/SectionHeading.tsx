import React from "react";

export default function SectionHeading({
  children,
  accent = "#FFD23F",
}: {
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
      <span
        className="w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-45 border-2 border-[#17140F] shrink-0"
        style={{ backgroundColor: accent }}
      />
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#17140F] tracking-tight">
        {children}
      </h2>
      <span className="hidden sm:block flex-1 h-[2px] bg-[#17140F]/12 ml-2" />
    </div>
  );
}
