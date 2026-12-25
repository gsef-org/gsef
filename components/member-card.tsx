"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface MemberCardProps {
  id: string;
  handle: string;
  email: string;
  tier: string;
  joined: string;
  status: string;
}

export default function MemberCard({
  id,
  handle,
  email,
  tier,
  joined,
  status,
}: MemberCardProps) {
  const router = useRouter();
  return (
    <div className="flex min-h-[calc(100dvh-144px)] items-center justify-center px-8">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8">
          <span className="w-5 h-5 text-[#10b981]">●</span>
          <span className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">
            gsef-hq — member card
          </span>
        </div>

        {/* Membership card */}
        <div className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(16,185,129,0.06),transparent_70%)] pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-1 bg-[#10b981]" />

          <div className="p-8 relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981] font-mono text-sm font-bold">
                G
              </div>
              <div>
                <span className="text-xs font-body text-[#10b981]/80 uppercase tracking-wider font-semibold block">
                  Global Student Engineers Federation
                </span>
                <span className="text-lg font-display text-[#f4f4f2] tracking-tight">Membership Card</span>
              </div>
            </div>

            <hr className="rule mb-6" />

            <dl className="space-y-5">
              <div className="flex items-baseline gap-3">
                <dt className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold w-20">
                  Member ID
                </dt>
                <dd className="text-display-sm font-display font-mono text-[#f4f4f2]">{id}</dd>
              </div>

              <div className="flex items-baseline gap-3">
                <dt className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold w-20">
                  Handle
                </dt>
                <dd className="text-lg font-display text-[#f4f4f2]">{handle}</dd>
              </div>

              <div className="flex items-baseline gap-3">
                <dt className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold w-20">
                  Email
                </dt>
                <dd className="text-lg font-mono text-[#10b981]">{email}</dd>
              </div>

              <div className="flex items-baseline gap-3">
                <dt className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold w-20">
                  Tier
                </dt>
                <dd className="text-lg font-display text-[#f4f4f2]">{tier}</dd>
              </div>

              <div className="flex items-baseline gap-3">
                <dt className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold w-20">
                  Joined
                </dt>
                <dd className="text-lg font-mono text-[#f4f4f2]">{joined}</dd>
              </div>

              <div className="flex items-baseline gap-3">
                <dt className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold w-20">
                  Status
                </dt>
                <dd className={`inline-flex items-center gap-1.5 px-2 py-1 rounded border text-[10px] font-mono font-bold ${
                  status === "active"
                    ? "border-[#10b981]/20 bg-[#10b981]/05 text-[#10b981]"
                    : "border-[rgba(255,255,255,0.08)] bg-transparent text-[#7a7a74]"
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                  {status}
                </dd>
              </div>
            </dl>

            <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.06)]">
              <p className="text-[11px] text-[#7a7a74] uppercase tracking-wider font-semibold mb-2">
                Technical &amp; domain support
              </p>
              <p className="text-xs font-mono text-[#a9a9a2]">ryopc.org</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-between gap-4">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-xs font-body text-[#a9a9a2] hover:text-[#10b981] transition-colors"
          >
            Admin console →
          </Link>
          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                window.sessionStorage.removeItem("gsef_session");
                router.push("/login");
              }
            }}
            className="inline-flex items-center gap-2 text-xs font-body text-[#7a7a74] hover:text-[#ef4444] transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
