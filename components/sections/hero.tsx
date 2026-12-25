"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe, ArrowRight, Terminal, Link as LinkIcon } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-7xl w-full px-8 sm:px-8 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#121214]/40 text-[#10b981] text-xs font-semibold text-body mb-6">
              <span className="w-1 h-1 rounded-full bg-[#10b981] animate-pulse" />
              World Headquarters — Active
            </div>

            <h1 className="text-display-lg mb-6 font-display">
              The world headquarters for student engineers
            </h1>

            <p className="text-lead mb-8 max-w-[64ch] text-[#a9a9a2]">
              GSEF connects student engineers worldwide through OSS development,
              hackathons, and technical exchange. JSEF (Japan) is the first
              official regional chapter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#membership">
                <Button variant="primary" className="w-full sm:w-auto flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4" /> Join GSEF
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link
                href="https://jsef.ryopc.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <Button variant="secondary" className="w-full sm:w-auto flex items-center justify-center gap-2">
                  <LinkIcon className="w-4 h-4" /> First Chapter: JSEF
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[rgba(255,255,255,0.08)] bg-[#121214]/60 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5 pb-3 border-b border-[rgba(255,255,255,0.06)]">
                <Terminal className="w-4 h-4 text-[#10b981]" />
                <span className="text-xs font-body text-[#f4f4f2] font-semibold uppercase tracking-wider">
                  gsef-hq — status
                </span>
              </div>
              <div className="font-mono text-[13px] leading-[1.7] space-y-3">
                <div className="flex gap-4">
                  <span className="text-[#7a7a74]">status</span>
                  <span className="text-[#10b981]">● active</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#7a7a74]">chapter.01</span>
                  <span className="text-[#f4f4f2]">jsef · ryopc.org</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#7a7a74]">members</span>
                  <span className="text-[#f4f4f2]">under 25 · fiscal year end Mar 31</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#7a7a74]">governance</span>
                  <span className="text-[#f4f4f2]">student-majority board</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
