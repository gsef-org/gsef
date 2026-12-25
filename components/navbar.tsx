"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#chapters", label: "Chapters" },
  { href: "#membership", label: "Membership" },
  { href: "#governance", label: "Governance" },
  { href: "#activities", label: "Activities" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(255,255,255,0.06)] bg-[#0a0a0b]/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl w-full px-8 sm:px-8 lg:px-8 h-[72px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.jpg"
              alt="GSEF logo"
              className="w-9 h-9 rounded-md block"
            />
            <div className="text-left">
              <span className="text-[22px] font-bold text-[#f4f4f2] tracking-tight font-display">
                GSEF
              </span>
              <span className="text-[11px] text-[#7a7a74] uppercase tracking-wider font-body">
                Global Headquarters
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-nav">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#a9a9a2] hover:text-[#10b981] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://github.com/gsef-org/.github/issues/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Button variant="secondary" size="default" className="whitespace-nowrap">
                Join
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button variant="secondary" size="default" onClick={() => setOpen((o) => !o)} aria-label="Open menu">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[rgba(255,255,255,0.06)] bg-[#0a0a0b] px-8 pb-8">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-[#a9a9a2] hover:bg-[#121214] hover:text-[#10b981] transition-colors block"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://github.com/gsef-org/.github/issues/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[#f4f4f2] hover:bg-[#121214] transition-colors block"
            >
              Join
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
