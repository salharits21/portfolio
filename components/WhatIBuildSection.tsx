"use client";

import React from "react";
import { Server, Smartphone, Network, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";

export default function WhatIBuildSection() {
  const items = [
    {
      title: "Backend Systems",
      desc: "APIs, business logic, authentication, database operations, and system integrations.",
      icon: Server,
      accent: "#3B82F6",
    },
    {
      title: "Full-Stack Applications",
      desc: "Modern web and mobile applications connecting frontend experiences with reliable backend services.",
      icon: Smartphone,
      accent: "#8B5CF6",
    },
    {
      title: "Data & System Integration",
      desc: "Connecting application services, databases, recommendation systems, payment gateways, and data-processing components.",
      icon: Network,
      accent: "#D946EF",
    },
    {
      title: "Practical Digital Products",
      desc: "Software designed around real user needs, workflows, and business objectives.",
      icon: Sparkles,
      accent: "#10B981",
    },
  ];

  return (
    <section className="mb-32 max-w-6xl mx-auto px-6 sm:px-8">

      <ScrollReveal direction="up" distance={30} duration={600}>
        <SectionHeading accent="#FF5A5F">WHAT I BUILD</SectionHeading>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <ScrollReveal
              key={idx}
              direction="up"
              distance={40}
              duration={700}
              delay={idx * 120}
              className="h-full"
            >
              <div
                className="neo-card neo-card-hover group relative overflow-hidden h-full p-7 sm:p-8"
                style={{ backgroundColor: `${item.accent}1F` }}
              >
                {/* Decorative circle */}
                <div
                  className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full border-2 border-[#17140F]/15 opacity-60 pointer-events-none"
                  style={{ backgroundColor: `${item.accent}33` }}
                />

                <div className="flex items-start gap-5 relative z-10">
                  <div
                    className="p-3.5 rounded-2xl bg-[#FFFDF8] border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] shrink-0 transition-transform group-hover:-rotate-6 group-hover:scale-105"
                    style={{ color: item.accent }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[#17140F] mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-[#5A5346] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

    </section>
  );
}
