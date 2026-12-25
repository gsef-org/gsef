"use client";

import { cn } from "@/components/ui/cn";

const tiers = [
  {
    name: "本会員",
    en: "Regular Member",
    age: "満25歳年度末まで",
    desc:
      "主体的に開発・運営・制作に参画する学生。JSEF の核となるメンバーです。",
    perks: [
      "総会での議決権",
      "理事会への立候補権",
      "専用メールアドレス（希望アカウント名@ryopc.org）の付与申請権",
    ],
    highlight: true,
  },
  {
    name: "準会員",
    en: "Associate Member",
    age: "満25歳年度末まで",
    desc:
      "学習中の学生、デザイン・企画・広報などの非エンジニア学生。実績に応じて本会員へ昇格可能。",
    perks: [
      "コミュニティ・イベント・プロジェクトへの参加権",
      "理事会承認による本会員への昇格",
    ],
    highlight: false,
  },
  {
    name: "賛助会員",
    en: "Supporting Member",
    age: "26歳年度以降・法人・団体",
    desc:
      "活動を応援する社会人エンジニア、保護者、教員、企業・団体。メンター・技術助言・資源支援を提供。",
    perks: [
      "メンター・技術助言・資源支援",
      "顕著な貢献者は「賛助役員」に選任（議決権あり）",
    ],
    highlight: false,
  },
];

export default function Membership() {
  return (
    <section id="membership" className="pt-24 pb-32 border-y border-[rgba(255,255,255,0.08)]">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-3 tracking-tight">
            会員制度・特典<span className="text-[#10B981]"> / Membership</span>
          </h2>
          <p className="text-xl text-[#10B981]/90 font-medium tracking-tight uppercase">
            Join our community
          </p>
          <p className="mt-4 text-[#A1A1AA] max-w-xl mx-auto leading-relaxed">
            年齢基準：満25歳に達する日の属する年度の末日（3月31日）までが対象です。
          </p>
        </div>

        {/* Comparison Matrix */}
        <div className="overflow-x-auto mb-16">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.08)]">
                <th className="pb-4 text-left text-xs font-bold text-[#71717A] uppercase tracking-wider">項目</th>
                {tiers.map((tier) => (
                  <th
                    key={tier.name}
                    className="pb-4 pr-8 text-right text-xs font-bold text-[#FAFAFA] uppercase tracking-wider"
                  >
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.08)]">
              <tr className="text-sm">
                <td className="py-4 pr-8 text-[#A1A1AA] font-mono">年齢基準</td>
                {tiers.map((tier) => (
                  <td key={tier.name} className="py-4 pr-8 text-right text-[#FAFAFA]">
                    {tier.age}
                  </td>
                ))}
              </tr>
              <tr className="text-sm">
                <td className="py-4 pr-8 text-[#A1A1AA] font-mono">対象</td>
                {tiers.map((tier) => (
                  <td
                    key={tier.name}
                    className={`py-4 pr-8 text-right ${tier.highlight ? "text-[#10B981]" : "text-[#FAFAFA]"}`}
                  >
                    {tier.desc.split("。")[0]}。
                  </td>
                ))}
              </tr>
              <tr className="text-sm">
                <td className="py-4 pr-8 text-[#A1A1AA] font-mono">議決権</td>
                {tiers.map((tier) => (
                  <td key={tier.name} className="py-4 pr-8 text-right text-center">
                    {tier.name === "本会員" || tier.name === "賛助会員" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)] text-[#10B981] text-[10px]">
                        ○
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[rgba(255,255,255,0.08)] bg-transparent text-[#71717A] text-[10px]">
                        ×
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="text-sm">
                <td className="py-4 pr-8 text-[#A1A1AA] font-mono">理事会立候補</td>
                {tiers.map((tier) => (
                  <td key={tier.name} className="py-4 pr-8 text-right text-center">
                    {tier.name === "本会員" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)] text-[#10B981] text-[10px]">
                        ○
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[rgba(255,255,255,0.08)] bg-transparent text-[#71717A] text-[10px]">
                        ×
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="text-sm">
                <td className="py-4 pr-8 text-[#A1A1AA] font-mono">@ryopc.org メール</td>
                {tiers.map((tier) => (
                  <td key={tier.name} className="py-4 pr-8 text-right text-center">
                    {tier.name === "本会員" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[rgba(16,185,129,0.2)] bg-[rgba(16,185,129,0.05)] text-[#10B981] text-[10px]">
                        ○
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[rgba(255,255,255,0.08)] bg-transparent text-[#71717A] text-[10px]">
                        ×
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="text-sm">
                <td className="py-4 pr-8 text-[#A1A1AA] font-mono">参加費用</td>
                {tiers.map((tier) => (
                  <td key={tier.name} className="py-4 pr-8 text-right text-center text-[#FAFAFA]">
                    {tier.name === "賛助会員" ? "要相談" : "無料"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Detail Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier) => {
            const badgeClass = cn(
              "inline-block px-3 py-1 rounded-lg text-xs font-bold border",
              tier.highlight
                ? "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20"
                : "bg-[rgba(255,255,255,0.03)] text-[#A1A1AA] border-[rgba(255,255,255,0.08)]",
            );
            const cardClass = cn(
              "rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111114] p-6 hover:border-[rgba(255,255,255,0.15)] transition-colors",
              tier.highlight && "border-[#10B981]/30 bg-[#111114]/80",
            );
            return (
              <article key={tier.name} className={cardClass}>
                <div className="mb-4">
                  <span className="text-xs font-bold text-[#10B981]/80 uppercase tracking-wider block mb-1">
                    {tier.age}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-[#FAFAFA] tracking-tight">{tier.name}</span>
                    <span className="text-sm text-[#A1A1AA]">{tier.en}</span>
                  </div>
                </div>
                <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
                  {tier.desc}
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.perks.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#A1A1AA] text-sm leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 bg-[#10B981] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4">
                  <span className={badgeClass}>
                    {tier.highlight ? "おすすめ" : "参加可能"}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
