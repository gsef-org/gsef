"use client";

import { Code2, Zap, Users as UsersIcon, Globe } from "lucide-react";

const activities = [
  {
    num: "01",
    title: "OSS collaborative development",
    icon: Code2,
    body:
      "Open-source software and web tools planned and built on GitHub, in students&rsquo; hands, for the world.",
  },
  {
    num: "02",
    title: "Tech exchange &amp; hackathon",
    icon: Zap,
    body:
      "Online lightning talks, code reviews, and cross-generational team development that build practical skill.",
  },
  {
    num: "03",
    title: "Co-creation beyond engineering",
    icon: UsersIcon,
    body:
      "UI/UX design, documentation, planning, and PR &mdash; a space where non-engineering students build too.",
  },
  {
    num: "04",
    title: "Global collaboration",
    icon: Globe,
    body:
      "Exchange with overseas student developers and international projects through GSEF headquarters.",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="text-display-md font-display">Activities</h2>
          <p className="lead text-[#a9a9a2]">
            What the federation does, from local chapters to the global network.
          </p>
        </div>

        <div className="space-y-10">
          {activities.map((a) => {
            const Icon = a.icon;
            return (
              <article
                key={a.num}
                className="flex items-start gap-6 border-b border-[rgba(255,255,255,0.04)] pb-10 last:border-0 last:pb-0"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)] text-[#10b981] text-xs font-mono font-bold">
                  {a.num}
                </div>
                <div className="flex-1 measure">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon className="w-4 h-4 text-[#10b981]" />
                    <span className="text-lg font-display text-[#f4f4f2] font-semibold">
                      {a.title}
                    </span>
                  </div>
                  <p className="text-body text-[#a9a9a2] leading-relaxed">
                    {a.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
