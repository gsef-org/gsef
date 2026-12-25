"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GitBranch, Globe, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative z-10 pt-24 pb-32 lg:pt-36 lg:pb-40">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#111114]/50 text-[#10B981] text-xs font-semibold">
              <span className="w-1 h-1 rounded-full bg-[#10B981] animate-pulse" />
              Global Student Engineers Federation (GSEF) — Japan Chapter
            </div>

            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-[#FAFAFA] tracking-tight leading-[1.05]">
              年齢や肩書きを越え、<br />
              <span className="text-[#10B981]">日本の学生エンジニアが世界とつながる場所。</span>
            </h1>

            <p className="max-w-xl text-lg text-[#A1A1AA] leading-relaxed">
              小学生から大学院生・高専生まで、満25歳以下の学生エンジニア・クリエイターが集う学生主体の連盟。グローバル本部 GSEF と連携し、OSS開発・ハッカソン・技術交流を推進します。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#membership">
                <Button variant="emerald" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
                  <Globe className="w-5 h-5" /> メンバーに応募する（GitHub）
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="https://gsef.example" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                <Button variant="outline" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
                  <GitBranch className="w-5 h-5" /> GSEF グローバル本部を見る
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3 text-[11px] text-[#71717A]">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                年齢・所属不問
              </span>
              <span className="w-px h-3 bg-[rgba(255,255,255,0.08)]" />
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                満25歳年度末まで
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111114] overflow-hidden shadow-lg">
              <div className="bg-[#18181B] border-b border-[rgba(255,255,255,0.08)] px-4 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                  <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                  <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                </div>
                <div className="ml-auto text-[10px] text-[#71717A] font-mono">
                  jsef · main
                </div>
              </div>
              <div className="p-5 font-mono text-xs text-[#A1A1AA] space-y-2">
                <div className="text-[#FAFAFA] font-bold">$ jsef governance --status</div>
                <div className="pl-4">
                  <span className="text-[#10B981]">●</span> 学生過半数の理事会 — 有効<br />
                  <span className="text-[#38BDF8]">○</span> 総会二段階議決 — 有効<br />
                  <span className="text-[#10B981]">●</span> 1週間自動凍結の緊急規約 — 有効<br />
                  <span className="text-[#38BDF8]">○</span> 巡回委員制度 — 配備済<br />
                  <span className="text-[#38BDF8]">○</span> 段階的懲戒とリコール権 — 有効
                </div>
                <div className="mt-4 border-t border-[rgba(255,255,255,0.08)] pt-3">
                  <div className="text-[#FAFAFA] font-bold">$ ls organization</div>
                  <div className="pl-2 text-[#A1A1AA]">github.com/orgs/jsef</div>
                  <div className="pl-2 text-[#A1A1AA]">Japan Student Engineers Federation</div>
                  <div className="pl-2 text-[#A1A1AA]">A Regional Chapter of GSEF</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
