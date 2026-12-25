"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Can elementary or junior high school students become members?",
    a:
      "Yes. Anyone under 25 can participate on equal terms until the end of the fiscal year in which they turn 25 (March 31), regardless of age or grade.",
  },
  {
    q: "Can programming beginners or designers participate?",
    a:
      "Yes, as Associate Members &mdash; including non-engineering creators in design, planning, and PR. They can be promoted to Regular Member based on their contributions.",
  },
  {
    q: "How do I get an @ryopc.org email address?",
    a:
      "After becoming a Regular Member, apply to the board for your desired account name (your-handle@ryopc.org) and receive it upon approval.",
  },
  {
    q: "Are there membership fees?",
    a:
      "Student Regular and Associate Members participate free of charge in principle. Supporting Member terms are by consultation.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="text-display-md font-display">Frequently asked questions</h2>
          <p className="lead text-[#a9a9a2]">Plain answers to the usual questions.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="border border-[rgba(255,255,255,0.06)] bg-[#121214] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-[#1a1a1d] transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-sm font-body text-[#f4f4f2] font-semibold">{`Q${i + 1}`}</span>
                    <span className="text-[#a9a9a2] text-sm leading-relaxed">{faq.q}</span>
                  </div>
                  <span
                    className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center transition-transform duration-200 border border-[rgba(255,255,255,0.06)] text-[10px] font-mono ${
                      isOpen
                        ? "bg-[#10b981] text-[#09090b] border-transparent rotate-90"
                        : "text-[#7a7a74]"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 border-t border-[rgba(255,255,255,0.06)] bg-[#0a0a0b]">
                    <p className="text-[#a9a9a2] text-sm leading-relaxed">
                      <span className="font-semibold text-[#10b981] mr-2">A.</span>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
