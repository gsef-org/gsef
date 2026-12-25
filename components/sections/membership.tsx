"use client";

const tiers = [
  {
    name: "Regular Member",
    age: "Under 25 &mdash; fiscal year end (March 31)",
    desc:
      "Students who take part in development, operations, and production. The core of GSEF.",
    perks: [
      "Voting rights at the General Assembly",
      "Right to stand for the board",
      "Apply for a custom email address (your-handle@ryopc.org)",
    ],
  },
  {
    name: "Associate Member",
    age: "Under 25 &mdash; fiscal year end (March 31)",
    desc:
      "Students in learning, and non-engineering creators in design, planning, and PR. Promotable to Regular Member on achievement.",
    perks: [
      "Take part in community, events, and projects",
      "Promotion to Regular Member upon board approval",
    ],
  },
  {
    name: "Supporting Member & Supporting Officer",
    age: "Age 26+ fiscal year &middot; individuals, corporations, organizations",
    desc:
      "Working engineers, parents, teachers, corporations, and organizations that support the work. Provide mentorship, technical advice, and resources.",
    perks: [
      "Mentorship, technical advice, and resource support",
      "Distinguished contributors appointed Supporting Officer, with voting rights",
    ],
  },
];

export default function Membership() {
  return (
    <section id="membership" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="text-display-md font-display">Membership</h2>
          <p className="lead text-[#a9a9a2]">
            Age limit: eligible until the end of the fiscal year in which a member turns 25 (March 31).
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-10">
          {tiers.map((tier, i) => (
            <article
              key={tier.name}
              className="border border-[rgba(255,255,255,0.06)] bg-[#121214] rounded-xl p-10"
            >
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-display-sm font-display">{tier.name}</span>
                <span className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">
                  {i === 0 ? "Core tier" : "Open to join"}
                </span>
              </div>
              <p className="text-xs font-body text-[#10b981]/80 uppercase tracking-wider font-semibold mb-4 block">
                {tier.age}
              </p>
              <p className="text-body text-[#a9a9a2] leading-relaxed mb-6">
                {tier.desc}
              </p>
              <ul className="space-y-3">
                {tier.perks.map((p, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-[#a9a9a2] text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 bg-[#10b981] shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <hr className="rule my-12" />

        <div className="text-center">
          <p className="text-[#7a7a74] text-sm mb-6 max-w-[48ch] mx-auto">
            Apply through the GSEF GitHub organization. Board approval required for Regular Member
            status and the @ryopc.org email address.
          </p>
          <a
            href="https://github.com/gsef-org/.github/issues/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-body text-[#f4f4f2] hover:text-[#10b981] transition-colors"
          >
            Submit application <span className="w-3 h-3">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
