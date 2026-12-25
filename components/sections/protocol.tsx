"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Terminal, ArrowRight } from "lucide-react";

export default function Protocol() {
  return (
    <section id="protocol" className="section">
      <div className="wrap">
        <div className="section-head section-head">
          <h2 className="text-display-md font-display">Join the federation</h2>
          <p className="lead text-[#a9a9a2]">
            Apply through the GSEF GitHub organization. Regular Members gain voting rights, board
            candidacy, and a custom <span className="font-mono text-[#f4f4f2]">your-handle@ryopc.org</span>
            email address upon board approval.
          </p>
        </div>

        <div className="protocol-block">
          <div className="protocol-header">
            <Terminal className="w-4 h-4" />
            <span className="text-xs font-body text-[#f4f4f2] font-semibold uppercase tracking-wider">
              join protocol
            </span>
          </div>
          <div className="protocol-body">
            <p className="protocol-line">
              <span className="protocol-val protocol-accent">$</span>
              <span className="protocol-val">gsef join --chapter jsef</span>
            </p>
            <p className="protocol-line">
              <span className="protocol-key">age limit</span>
              <span className="protocol-val">fiscal year end of turning 25 (March 31)</span>
            </p>
            <p className="protocol-line">
              <span className="protocol-key">tiers</span>
              <span className="protocol-val">regular · associate · supporting member &amp; officer</span>
            </p>
            <p className="protocol-line">
              <span className="protocol-key">perk</span>
              <span className="protocol-val">custom email @ryopc.org (board approval)</span>
            </p>
            <p className="protocol-line">
              <span className="protocol-key">apply</span>
              <span className="protocol-val">
                https://github.com/gsef-org/.github/issues/
              </span>
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="#membership">
            <Button variant="primary" className="flex items-center gap-2">
              View membership tiers <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
