"use client";

const rules = [
  {
    number: "01",
    title: "学生過半数の理事会",
    en: "Student-majority Board",
    body:
      "理事の過半数は本会員から立候補・選出された学生が占め、学生主体の運営を法的に保証します。",
  },
  {
    number: "02",
    title: "総会二段階議決",
    en: "Two-stage General Assembly",
    body:
      "会則変更や除名などの重要事項は、理事会可決後に総会での議決を必須とするチェック＆バランスです。",
  },
  {
    number: "03",
    title: "1週間自動凍結の緊急規約",
    en: "1-week Auto-expiry Emergency Rule",
    body:
      "セキュリティ等の緊急時は理事会決議で暫定規約を施行可能（7日後に自動失効）。恒久的な権力集中を防ぎます。",
  },
  {
    number: "04",
    title: "巡回委員制度",
    en: "Patrol Committee",
    body:
      "コミュニティの安全と秩序を守る現場モデレーター。問題の早期発見と対応を担います。",
  },
  {
    number: "05",
    title: "段階的懲戒とリコール権",
    en: "Progressive Discipline & Recall",
    body:
      "軽微な違反の強制降格・除名（最低1か月の制限期間）、および総会全員一致による理事会総解任権。",
  },
];

export default function Governance() {
  return (
    <section id="governance" className="pt-24 pb-32">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-3 tracking-tight">
            ガバナンス<span className="text-[#10B981]"> / Governance</span>
          </h2>
          <p className="text-xl text-[#10B981]/90 font-medium tracking-tight uppercase">
            Transparent & Democratic
          </p>
          <p className="mt-4 text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
            JSEF / GSEF 共通の先進的なガバナンスルール。学生主体・透明性・チェック＆バランスを重視しています。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {rules.map((rule) => (
            <article
              key={rule.number}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111114] p-6 hover:border-[rgba(16,185,129,0.3)] transition-colors"
            >
              <div className="flex items-start gap-3 mb-5">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981] font-mono text-sm font-bold">
                  {rule.number}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#FAFAFA] mb-1 tracking-tight">
                    {rule.title}
                  </h3>
                  <span className="text-xs text-[#10B981]/80 uppercase tracking-wider font-medium block">
                    {rule.en}
                  </span>
                </div>
              </div>
              <p className="text-[#A1A1AA] text-sm leading-relaxed">
                {rule.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
