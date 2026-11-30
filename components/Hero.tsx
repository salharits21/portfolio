"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin, Sparkles, Code2, Terminal } from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import ScrollReveal from "@/components/ScrollReveal";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center pt-36 pb-24 mb-24 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="fixed inset-0 z-[-1] dot-grid opacity-70 pointer-events-none" />
      <div className="fixed inset-0 z-[-2] atmosphere pointer-events-none" />

      {/* Decorative floating shapes */}
      <div className="absolute top-28 right-[46%] w-10 h-10 rounded-full bg-[#FF5A5F] border-2 border-[#17140F] float-slow hidden lg:block" />
      <div className="absolute bottom-32 left-6 w-14 h-14 rounded-2xl bg-[#2F6BFF] border-2 border-[#17140F] rotate-12 float-slower hidden lg:block" />
      <div className="absolute top-40 left-[42%] text-[#17140F] spin-slow hidden xl:block">
        <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
          <path d="M23 2v42M2 23h42M8 8l30 30M38 8L8 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">

          {/* Left Column: Copy & Headlines */}
          <ScrollReveal
            direction="up"
            distance={30}
            duration={700}
            delay={100}
            className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start"
          >

            {/* Oversized Headline */}
            <h1 className="font-display text-[2.7rem] sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.02] text-[#17140F] mb-5 tracking-tight">
              <span className="block text-2xl sm:text-3xl font-semibold text-[#5A5346] mb-1 tracking-normal">
                Hi, I&apos;m
              </span>
              <span className="relative inline-block">
                <span className="absolute inset-x-[-4px] bottom-1.5 top-2 bg-[#C8F24E] -rotate-1 rounded-[4px]" />
                <span className="relative">Faishal Harits Al Fajri</span>
              </span>
            </h1>

            {/* Software Engineer Label */}
            <p className="inline-flex items-center gap-2 font-mono-tech text-[10px] sm:text-xs text-[#17140F] mb-7 tracking-[0.14em] font-bold uppercase bg-[#FFD23F] border-2 border-[#17140F] rounded-full px-3.5 py-1.5 neo-shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              SOFTWARE ENGINEER
            </p>

            {/* Subtitle */}
            <p className="font-sans text-base sm:text-xl text-[#5A5346] leading-relaxed max-w-2xl mb-8">
              Software Engineering graduate focused on backend systems, full-stack applications, APIs, databases, and practical digital products.
            </p>

            {/* Location Tag */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono-tech text-[#5A5346] mb-8 neo-chip px-3.5 py-1.5">
              <MapPin className="w-4 h-4 text-[#FF5A5F]" />
              <span>Based in Kendal, Indonesia</span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-[#2F6BFF] hover:bg-[#1F55E0] text-white font-sans font-bold text-sm sm:text-base rounded-xl px-7 py-3.5 border-2 border-[#17140F] shadow-[4px_4px_0_#17140F] hover:shadow-[6px_6px_0_#17140F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#17140F] transition-all"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#FFFDF8] hover:bg-[#FFE9C7] text-[#17140F] font-sans font-bold text-sm sm:text-base rounded-xl px-7 py-3.5 border-2 border-[#17140F] shadow-[4px_4px_0_#17140F] hover:shadow-[6px_6px_0_#17140F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#17140F] transition-all"
              >
                <span>Get in Touch</span>
              </a>

              <a
                href="https://github.com/salharits21"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 bg-[#FFD23F] hover:bg-[#FFC400] text-[#17140F] font-sans font-bold text-sm sm:text-base rounded-xl px-5 py-3.5 border-2 border-[#17140F] shadow-[4px_4px_0_#17140F] hover:shadow-[6px_6px_0_#17140F] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#17140F] transition-all"
              >
                <GitHubIcon className="w-5 h-5" />
                <span>GitHub</span>
              </a>
            </div>

          </ScrollReveal>

          {/* Right Column: Profile Photo */}
          <ScrollReveal
            direction="up"
            distance={30}
            duration={800}
            delay={50}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-full lg:max-w-[360px] aspect-square flex items-center justify-center">

              {/* Backing colored cards */}
              <div className="absolute inset-0 bg-[#FF7BC5] border-2 border-[#17140F] rounded-[2rem] rotate-[5deg] translate-x-2 translate-y-2" />
              <div className="absolute inset-0 bg-[#2F6BFF] border-2 border-[#17140F] rounded-[2rem] -rotate-[4deg] -translate-x-1.5 -translate-y-1.5" />

              {/* Washi tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#C8F24E] border-2 border-[#17140F] -rotate-3 z-30" />

              {/* Main Frame */}
              <div className="relative w-full h-full bg-[#FFFDF8] border-2 border-[#17140F] rounded-[2rem] overflow-hidden shadow-[8px_8px_0_#17140F] group z-10">

                {/* Profile Picture */}
                <div className="relative w-full h-full p-2">
                  <Image
                    src="https://assets.salharits.me/Untitled%20design%20(1)-Photoroom%20(1).png"
                    alt="Faishal Harits Al Fajri"
                    width={400}
                    height={400}
                    priority
                    className="w-full h-full object-cover object-center rounded-[1.4rem] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Bottom Overlay Banner */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#17140F] flex items-center justify-between z-20 shadow-[2px_2px_0_#17140F]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#17C7A8] shadow-[0_0_0_2px_#17140F]" />
                    <span className="font-mono-tech text-[10px] sm:text-[11px] text-[#17140F] font-bold whitespace-nowrap">Ready to Build</span>
                  </div>
                  <span className="font-mono-tech text-[9px] sm:text-[10px] text-[#5A5346] whitespace-nowrap">Telkom Univ &apos;26</span>
                </div>

              </div>

              {/* Floating Badge: Fullstack */}
              <div className="absolute -top-5 -right-3 sm:-top-6 sm:-right-5 px-3 py-2 rounded-xl bg-[#FFD23F] border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center gap-1.5 z-30 rotate-3 hover:rotate-0 transition-transform duration-300">
                <Code2 className="w-4 h-4 text-[#17140F]" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] text-[#17140F] font-bold">Fullstack</span>
              </div>

              {/* Floating Badge: Backend */}
              <div className="absolute -bottom-5 -left-3 sm:-bottom-6 sm:-left-5 px-3 py-2 rounded-xl bg-[#8B5CF6] border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center gap-1.5 z-30 -rotate-3 hover:rotate-0 transition-transform duration-300">
                <Terminal className="w-4 h-4 text-white" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] text-white font-bold">Backend Dev</span>
              </div>

              {/* Star sticker */}
              <div className="absolute -bottom-4 -right-4 w-11 h-11 rounded-full bg-[#FF5A5F] border-2 border-[#17140F] shadow-[2px_2px_0_#17140F] flex items-center justify-center z-30">
                <Sparkles className="w-5 h-5 text-white" />
              </div>

            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
