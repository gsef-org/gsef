"use client";

export default function About() {
  return (
    <section id="about" className="section section--thin">
      <div className="wrap">
        <div className="section-head">
          <h2 className="text-display-md font-display">The world&rsquo;s student engineers, under one federation</h2>
          <p className="lead text-[#a9a9a2]">
            GSEF is the world headquarters of the student engineers federation &mdash; a student-led
            organization connecting engineers under 25 across OSS development, hackathons, and technical
            exchange. Membership runs to the end of the fiscal year in which a member turns 25 (March 31).
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="measure">
            <p className="text-body text-[#a9a9a2] leading-relaxed">
              Every national chapter operates under GSEF&rsquo;s shared governance: a student-majority
              board, two-step General Assembly ratification, and graduated discipline with a minimum
              one-month cooldown. The General Assembly holds the unanimous right to recall the entire
              board.
            </p>
            <p className="text-body text-[#a9a9a2] leading-relaxed mt-6">
              Regular Members hold voting rights, board candidacy, and may apply for a custom
              <span className="text-[#f4f4f2] font-mono">your-handle@ryopc.org</span> email address upon
              board approval. Technical and domain support is provided by ryopc.org.
            </p>
          </div>
          <div className="border border-[rgba(255,255,255,0.06)] bg-[#121214] rounded-xl p-10">
            <p className="text-sm font-body text-[#f4f4f2] font-semibold uppercase tracking-wider mb-3">
              World headquarters
            </p>
            <p className="text-body text-[#a9a9a2] leading-relaxed">
              GSEF sets the global standard for student engineering organization &mdash; from membership
              and governance to the regional chapter network &mdash; while each chapter runs its own
              local activity in its own language.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
