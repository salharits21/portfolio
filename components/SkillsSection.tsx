"use client";

import React from "react";
import { Code2, Server, Layout, Database, Wrench } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";

export default function SkillsSection() {
  const skillGroups = [
    {
      category: "Programming Languages",
      icon: Code2,
      accent: "#3B82F6",
      skills: ["PHP", "JavaScript", "Go"],
    },
    {
      category: "Backend",
      icon: Server,
      accent: "#8B5CF6",
      skills: ["Laravel", "Node.js", "Express.js", "RESTful API development"],
    },
    {
      category: "Frontend",
      icon: Layout,
      accent: "#D946EF",
      skills: ["React", "Flutter"],
    },
    {
      category: "Databases",
      icon: Database,
      accent: "#10B981",
      skills: ["MySQL", "PostgreSQL"],
    },
    {
      category: "Other Technologies",
      icon: Wrench,
      accent: "#F59E0B",
      skills: ["Xendit", "Antigravity", "OpenGrep"],
    },
  ];

  return (
    <section id="skills" className="mb-32 max-w-6xl mx-auto px-6 sm:px-8 scroll-mt-28">

      <ScrollReveal direction="up" distance={30} duration={600}>
        <SectionHeading accent="#C8F24E">TECH STACK</SectionHeading>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, idx) => {
          const Icon = group.icon;
          return (
            <ScrollReveal
              key={idx}
              direction="up"
              distance={40}
              duration={700}
              delay={idx * 100}
              className="h-full"
            >
              <div className="neo-card neo-card-hover overflow-hidden flex flex-col h-full">

                {/* Colored header */}
                <div
                  className="p-5 border-b-2 border-[#17140F] flex items-center gap-3"
                  style={{ backgroundColor: `${group.accent}2E` }}
                >
                  <div
                    className="p-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#17140F] shadow-[2px_2px_0_#17140F] shrink-0"
                    style={{ color: group.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#17140F] tracking-tight">
                    {group.category}
                  </h3>
                </div>

                {/* Skill chips */}
                <div className="p-5 flex-1">
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-tech text-[11px] font-medium px-3 py-1.5 rounded-full bg-[#FFF9F0] border-2 border-[#17140F]/80 text-[#17140F] hover:bg-[#C8F24E] transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t-2 border-dashed border-[#17140F]/20 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[#5A5346]">
                  <span>{group.skills.length} tools</span>
                  <span
                    className="w-3 h-3 rounded-full border-2 border-[#17140F]"
                    style={{ backgroundColor: group.accent }}
                  />
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

    </section>
  );
}
