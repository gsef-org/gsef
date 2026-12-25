"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe, ArrowRight, Terminal, Link as LinkIcon } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative z-10" style={{ minHeight: "88svh" }}>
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

            <p className="text-lead mb-10 max-w-[64ch] text-[#a9a9a2]">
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
            <div className="protocol-block">
              <div className="protocol-header">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-body text-[#f4f4f2] font-semibold uppercase tracking-wider">
                  gsef@global:~$
                </span>
              </div>
              <div className="protocol-body">
                <p className="protocol-line">
                  <span className="protocol-key">status</span>
                  <span className="protocol-val protocol-accent">● active</span>
                </p>
                <p className="protocol-line">
                  <span className="protocol-key">chapter.01</span>
                  <span className="protocol-val">jsef · ryopc.org</span>
                </p>
                <p className="protocol-line">
                  <span className="protocol-key">members</span>
                  <span className="protocol-val">under 25 · fiscal year end Mar 31</span>
                </p>
                <p className="protocol-line">
                  <span className="protocol-key">governance</span>
                  <span className="protocol-val">student-majority board</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
