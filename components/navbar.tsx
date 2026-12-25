"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, GitBranch } from "lucide-react";

const links = [
  { href: "#about", label: "概要", en: "About" },
  { href: "#activities", label: "活動内容", en: "Activities" },
  { href: "#membership", label: "会員制度", en: "Membership" },
  { href: "#governance", label: "ガバナンス", en: "Governance" },
  { href: "#faq", label: "よくある質問", en: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(255,255,255,0.08)] bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-[rgba(255,255,255,0.08)] bg-[#111114]">
              <span className="text-[10px] font-bold tracking-tighter text-[#FAFAFA]">J</span>
            </div>
            <div className="text-left">
              <span className="text-xl font-bold text-[#FAFAFA] tracking-tight">JSEF</span>
              <span className="text-[10px] text-[#A1A1AA] uppercase tracking-wider font-medium">
                Japan Student Engineers Federation
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-[#10B981] transition-colors group"
              >
                <span>{link.label}</span>
                <span className="text-[#71717A]/80">{link.en}</span>
              </Link>
            ))}
            <Link
              href="https://github.com/gsef-org/.github/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3"
            >
              <Button variant="emerald" size="sm" className="flex items-center gap-1.5 whitespace-nowrap">
                <GitBranch className="w-4 h-4" /> 入会申請
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setOpen((o) => !o)} aria-label="メニューを開閉">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[rgba(255,255,255,0.08)] bg-[#09090B] px-4 pb-6">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-[#A1A1AA] hover:bg-[#111114] hover:text-[#10B981] transition-colors"
              >
                {link.label} <span className="ml-auto text-[#71717A]/70">{link.en}</span>
              </Link>
            ))}
            <Link
              href="https://github.com/gsef-org/.github/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-[#FAFAFA] hover:bg-[#111114] transition-colors"
            >
              <GitBranch className="w-4 h-4" /> 入会申請（GitHub）
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
