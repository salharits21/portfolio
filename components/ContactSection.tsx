"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUp } from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import ScrollReveal from "@/components/ScrollReveal";

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ContactSection() {

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "faishalfajri.h@gmail.com";
  const phone = "+62 813-8534-6095";
  const linkedin = "https://www.linkedin.com/in/faishal-harits-al-fajri-2b146b250/";
  const github = "https://github.com/salharits21";
  const location = "Kendal, Central Java, Indonesia";

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="w-full border-t-2 border-[#17140F] pt-20 bg-[#FFF1DC] relative overflow-hidden scroll-mt-20">

      {/* Decorative background shapes */}
      <div className="absolute top-10 left-[8%] w-16 h-16 rounded-full bg-[#FF7BC5] border-2 border-[#17140F] float-slow hidden md:block" />
      <div className="absolute top-24 right-[10%] w-12 h-12 rounded-xl bg-[#C8F24E] border-2 border-[#17140F] rotate-12 float-slower hidden md:block" />

      {/* Contact Main Box */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 mb-20 relative z-10">
        <ScrollReveal direction="up" distance={40} duration={800}>
          <div className="bg-[#FFD23F] p-6 sm:p-12 rounded-[2rem] relative overflow-hidden border-2 border-[#17140F] shadow-[10px_10px_0_#17140F] text-center">

            {/* Decorative circles inside card */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#FFFDF8]/40 border-2 border-[#17140F]/10 pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#FF7BC5]/30 border-2 border-[#17140F]/10 pointer-events-none" />

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#17140F] tracking-tight mb-4 relative z-10">
              Let&apos;s build something useful.
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#3E382C] max-w-xl mx-auto mb-10 relative z-10">
              Have a project, opportunity, or idea worth discussing? I&apos;d be happy to connect.
            </p>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-10 text-left relative z-10">

              {/* Email */}
              <div className="bg-[#FFFDF8] p-4 rounded-xl border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform">
                <div className="overflow-hidden">
                  <span className="font-mono-tech text-[10px] text-[#5A5346] uppercase tracking-wider flex items-center gap-1 mb-0.5">
                    <Mail className="w-3 h-3 text-[#FF5A5F]" />
                    EMAIL
                  </span>
                  <span className="font-mono-tech text-xs text-[#17140F] font-semibold truncate block">{email}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(email, "email")}
                  title="Copy Email"
                  className="p-2 rounded-lg bg-[#FFF1DC] hover:bg-[#C8F24E] text-[#17140F] border-2 border-[#17140F] transition-colors shrink-0"
                >
                  {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFFDF8] p-4 rounded-xl border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform"
              >
                <div className="overflow-hidden">
                  <span className="font-mono-tech text-[10px] text-[#5A5346] uppercase tracking-wider block mb-0.5">LINKEDIN</span>
                  <span className="font-mono-tech text-xs text-[#17140F] font-semibold truncate block">Faishal Harits Al Fajri</span>
                </div>
                <div className="p-2 rounded-lg bg-[#0A66C2] text-white border-2 border-[#17140F] shrink-0">
                  <LinkedInIcon className="w-4 h-4" />
                </div>
              </a>

              {/* GitHub */}
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFFDF8] p-4 rounded-xl border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform"
              >
                <div className="overflow-hidden">
                  <span className="font-mono-tech text-[10px] text-[#5A5346] uppercase tracking-wider block mb-0.5">GITHUB</span>
                  <span className="font-mono-tech text-xs text-[#17140F] font-semibold truncate block">salharits21</span>
                </div>
                <div className="p-2 rounded-lg bg-[#17140F] text-white border-2 border-[#17140F] shrink-0">
                  <GitHubIcon className="w-4 h-4" />
                </div>
              </a>

              {/* Phone */}
              <div className="bg-[#FFFDF8] p-4 rounded-xl border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform">
                <div>
                  <span className="font-mono-tech text-[10px] text-[#5A5346] uppercase tracking-wider flex items-center gap-1 mb-0.5">
                    <Phone className="w-3 h-3 text-[#8B5CF6]" />
                    PHONE
                  </span>
                  <span className="font-mono-tech text-xs text-[#17140F] font-semibold block">{phone}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(phone, "phone")}
                  title="Copy Phone"
                  className="p-2 rounded-lg bg-[#FFF1DC] hover:bg-[#C8F24E] text-[#17140F] border-2 border-[#17140F] transition-colors shrink-0"
                >
                  {copiedPhone ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="bg-[#FFFDF8] p-4 rounded-xl border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] flex items-center gap-2 sm:col-span-2">
                <div>
                  <span className="font-mono-tech text-[10px] text-[#5A5346] uppercase tracking-wider flex items-center gap-1 mb-0.5">
                    <MapPin className="w-3 h-3 text-[#FF5A5F]" />
                    LOCATION
                  </span>
                  <span className="font-mono-tech text-xs text-[#17140F] font-semibold block">{location}</span>
                </div>
              </div>

            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 relative z-10">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 bg-[#2F6BFF] hover:bg-[#1F55E0] text-white font-sans font-bold text-sm rounded-xl px-7 py-3 border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] hover:shadow-[5px_5px_0_#17140F] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Email Me</span>
              </a>

              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 bg-[#FFFDF8] hover:bg-[#C8F24E] text-[#17140F] font-sans font-bold text-sm rounded-xl px-6 py-3 border-2 border-[#17140F] shadow-[3px_3px_0_#17140F] hover:shadow-[5px_5px_0_#17140F] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
              >
                <ArrowUp className="w-4 h-4" />
                <span>Back to Top</span>
              </button>
            </div>

          </div>
        </ScrollReveal>
      </div>

      {/* Footer Sub-Bar */}
      <div className="w-full border-t-2 border-[#17140F] bg-[#17140F] py-8">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-4 font-mono-tech text-xs text-[#FFF9F0]/70">
          <div>
            &copy; 2026 Faishal Harits Al Fajri • Built with precision.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-[#C8F24E] transition-colors flex items-center gap-1.5">
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#C8F24E] transition-colors flex items-center gap-1.5">
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span>Kendal, Indonesia</span>
            <button onClick={scrollToTop} className="hover:text-[#C8F24E] transition-colors">
              Back to top &uarr;
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
