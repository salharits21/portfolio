"use client";

import React from "react";
import { Quote } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";

export default function ManifestoSection() {
  const points = [
    "Understand the problem before implementation.",
    "Design clear system boundaries.",
    "Build maintainable backend logic.",
    "Keep APIs structured and predictable.",
    "Treat databases as part of the system architecture.",
    "Build with real users and workflows in mind.",
  ];

  const colors = ["#FFD23F", "#C8F24E", "#FF7BC5", "#8B5CF6", "#2F6BFF", "#17C7A8"];

  return (
    <section className="mb-32 max-w-6xl mx-auto px-6 sm:px-8">

      <ScrollReveal direction="up" distance={30} duration={600}>
        <SectionHeading accent="#FFD23F">HOW I APPROACH SOFTWARE</SectionHeading>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Quote Card */}
        <ScrollReveal
          direction="up"
          distance={40}
          duration={800}
          delay={100}
          className="lg:col-span-6"
        >
          <div className="bg-[#2F6BFF] p-8 sm:p-10 rounded-[2rem] relative overflow-hidden border-2 border-[#17140F] shadow-[8px_8px_0_#17140F] group">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#C8F24E]/40 rounded-full blur-3xl pointer-events-none" />

            <Quote className="w-10 h-10 text-[#C8F24E] mb-6 group-hover:rotate-12 transition-transform duration-300" />

            <blockquote className="font-sans text-lg sm:text-xl font-medium italic text-white leading-relaxed mb-6">
              &quot;I believe good software is not only about writing code. It is about understanding the problem, structuring the system, and building something that can actually be used.&quot;
            </blockquote>

            <div className="pt-4 border-t-2 border-white/25 flex items-center justify-between font-mono-tech text-xs">
              <span className="text-[#C8F24E] font-bold uppercase tracking-wider">
                FAISHAL HARITS AL FAJRI
              </span>
              <span className="text-white/70">Development Philosophy</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Principles List */}
        <div className="lg:col-span-6 space-y-3">
          {points.map((pt, idx) => (
            <ScrollReveal
              key={idx}
              direction="up"
              distance={25}
              duration={600}
              delay={150 + idx * 70}
            >
              <div className="bg-[#FFFDF8] p-4 rounded-xl border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
                <span
                  className="font-mono-tech text-sm font-bold text-[#17140F] px-3 py-1 rounded-md border-2 border-[#17140F]"
                  style={{ backgroundColor: colors[idx % colors.length] }}
                >
                  0{idx + 1}
                </span>
                <span className="font-sans text-sm text-[#5A5346] font-medium">
                  {pt}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

    </section>
  );
}
