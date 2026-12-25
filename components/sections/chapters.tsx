"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Chapters() {
  return (
    <section id="chapters" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="text-display-md font-display">Regional chapters</h2>
          <p className="lead text-[#a9a9a2]">
            JSEF (Japan Student Engineers Federation) is GSEF&rsquo;s first official regional chapter,
            based at https://jsef.ryopc.org.
          </p>
        </div>

        <div className="border border-[rgba(255,255,255,0.06)] bg-[#121214] rounded-xl p-12 flex flex-col md:flex-row gap-12 items-start">
          <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)] text-[#10b981] text-[24px] font-display font-bold">
            01
          </div>
          <div className="flex-1 measure">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-display-sm font-display">JSEF</span>
              <span className="text-xs font-body text-[#10b981]/80 uppercase tracking-wider font-semibold">
                Japan &middot; 1st Regional Chapter
              </span>
            </div>
            <p className="text-body text-[#a9a9a2] leading-relaxed mb-6 max-w-[60ch]">
              Japan Student Engineers Federation operates GSEF&rsquo;s activities in Japan &mdash;
              Japanese-language study groups, project promotion, and a bridge to world-class OSS
              development &mdash; under GSEF&rsquo;s shared governance and standards.
            </p>
            <Link
              href="https://jsef.ryopc.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-body text-[#f4f4f2] hover:text-[#10b981] transition-colors"
            >
              Open JSEF chapter <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
