"use client";

import React from "react";
import { GraduationCap, Award, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="mb-32 grid grid-cols-1 md:grid-cols-12 gap-12 max-w-6xl mx-auto px-6 sm:px-8 scroll-mt-28">

      {/* Left Column: About Me Bio */}
      <ScrollReveal
        direction="up"
        distance={40}
        duration={750}
        className="md:col-span-5 flex flex-col justify-start"
      >
        <SectionHeading accent="#FF7BC5">About Me</SectionHeading>

        <div className="neo-card p-7 sm:p-8 relative overflow-hidden">
          {/* Decorative dots */}
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#FF7BC5]/40 border-2 border-[#17140F]/10 pointer-events-none" />
          <div className="absolute top-5 right-5 w-3 h-3 rounded-full bg-[#FF5A5F] border-2 border-[#17140F]" />

          <p className="font-sans text-base text-[#5A5346] leading-relaxed mb-5 relative z-10">
            I&apos;m <strong className="text-[#17140F] font-bold">Faishal Harits Al Fajri</strong>, a Software Engineering graduate from Telkom University Bandung with a strong interest in building reliable web applications and backend systems.
          </p>

          <p className="font-sans text-base text-[#5A5346] leading-relaxed mb-5 relative z-10">
            My experience spans full-stack development, RESTful APIs, database design, system integration, and software development in both academic and professional environments.
          </p>

          <p className="font-sans text-base text-[#5A5346] leading-relaxed relative z-10">
            I enjoy working at the intersection of product ideas and engineering implementation — turning requirements into structured, maintainable, and usable software.
          </p>

          <div className="mt-6 pt-5 border-t-2 border-dashed border-[#17140F]/20 flex gap-1.5">
            <span className="h-2.5 w-10 rounded-full bg-[#2F6BFF] border border-[#17140F]" />
            <span className="h-2.5 w-6 rounded-full bg-[#FFD23F] border border-[#17140F]" />
            <span className="h-2.5 w-3 rounded-full bg-[#C8F24E] border border-[#17140F]" />
          </div>
        </div>
      </ScrollReveal>

      {/* Right Column: Education Timeline */}
      <ScrollReveal
        direction="up"
        distance={40}
        duration={750}
        delay={150}
        className="md:col-span-7 flex flex-col justify-start"
      >
        <div className="flex items-center gap-3 mb-10 sm:mb-12">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#8B5CF6] border-2 border-[#17140F] shrink-0" />
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#17140F] tracking-tight">
            Education
          </h3>
          <span className="hidden sm:block flex-1 h-[2px] bg-[#17140F]/12 ml-2" />
        </div>

        <div className="relative ml-2 sm:ml-4 pl-8 sm:pl-10 pb-4 flex-1 flex flex-col">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-[#17140F]/20 pointer-events-none" />

          {/* Timeline marker */}
          <div className="absolute left-[-9px] top-1.5 w-5 h-5 bg-[#FFD23F] border-2 border-[#17140F] rounded-full shadow-[2px_2px_0_#17140F]" />

          <div className="neo-card p-6 sm:p-7 relative overflow-hidden flex-1 flex flex-col">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#8B5CF6]/15 blur-2xl rounded-full pointer-events-none" />
            <GraduationCap className="absolute -bottom-8 -right-6 w-40 h-40 text-[#8B5CF6]/10 pointer-events-none" strokeWidth={1.25} />

            <div className="my-auto py-4 relative z-10">
              <p className="font-mono-tech text-[11px] text-[#5A5346] uppercase tracking-[0.16em] mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#8B5CF6]" />
                GRADUATION: AUGUST 2026
              </p>

              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#17140F] mb-1">
                Telkom University
              </h4>

              <p className="font-sans text-base text-[#5A5346] mb-4">
                Bachelor of Software Engineering (S.T. / S.Kom)
              </p>

              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#5A5346] mb-5">
                <MapPin className="w-3.5 h-3.5 text-[#FF5A5F]" />
                <span>Bandung, West Java</span>
              </div>

              <div className="inline-flex items-center space-x-2 bg-[#C8F24E] border-2 border-[#17140F] px-3.5 py-1.5 rounded-lg shadow-[2px_2px_0_#17140F] w-fit">
                <Award className="w-4 h-4 text-[#17140F]" />
                <span className="font-mono-tech text-xs font-bold text-[#17140F]">
                  GPA: 3.55 / 4.00
                </span>
              </div>
            </div>

            <div className="pt-8 flex items-center gap-2 relative z-10">
              <span className="h-2 flex-1 rounded-full bg-[#8B5CF6]/15" />
              <span className="h-2 w-10 rounded-full bg-[#8B5CF6]/30" />
              <span className="h-2 w-4 rounded-full bg-[#FFD23F]" />
            </div>
          </div>
        </div>

      </ScrollReveal>

    </section>
  );
}
