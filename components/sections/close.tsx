"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Close() {
  return (
    <section id="close" className="section section--thin">
      <div className="wrap">
        <div className="text-center">
          <h2 className="text-display-lg font-display mb-6">Chapter 01 is live. The network begins here.</h2>
          <p className="lead text-[#a9a9a2] max-w-[60ch] mx-auto mb-10">
            GSEF is the world headquarters for student engineers, and JSEF (Japan) is its first official
            regional chapter. Join the federation &mdash; under 25, student-led, governed by protocol.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="#membership">
              <Button variant="primary" className="flex items-center gap-2 whitespace-nowrap">
                Apply for membership <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link
              href="https://jsef.ryopc.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <Button variant="secondary" className="flex items-center justify-center gap-2 whitespace-nowrap">
                <span className="w-4 h-4">↗</span> Visit JSEF chapter
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
