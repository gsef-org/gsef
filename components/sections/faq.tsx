"use client";

import { useState } from "react";

const faqs = [
  {
    q: "小学生や中学生でも本会員になれますか？",
    a:
      "はい、満25歳に達する日の属する年度の末日（3月31日）までであれば、年齢・学年を問わず対等に活動できます。",
  },
  {
    q: "プログラミング初心者やデザイナーでも参加できますか？",
    a:
      "はい、準会員として参加でき、制作や運営の貢献実績に応じて本会員へ昇格することも可能です。",
  },
  {
    q: "@ryopc.org のメールアドレスはどうやって取得できますか？",
    a:
      "本会員になった後、理事会へ希望アカウント名を申請・承認されることで付与されます。",
  },
  {
    q: "会費はかかりますか？",
    a:
      "学生の本会員・準会員は原則無料で参加できます。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section id="faq" className="pt-24 pb-32 border-y border-[rgba(255,255,255,0.08)]">
      <div className="mx-auto max-w-3xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-3 tracking-tight">
            よくある質問<span className="text-[#10B981]"> / FAQ</span>
          </h2>
          <p className="text-xl text-[#10B981]/90 font-medium tracking-tight uppercase">
            Frequently Asked Questions
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111114] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[#18181B] transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-sm font-semibold text-[#FAFAFA]">{`Q${i + 1}`}</span>
                    <span className="text-[#A1A1AA] text-sm leading-relaxed">{faq.q}</span>
                  </div>
                  <span
                    className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center transition-transform duration-200 border border-[rgba(255,255,255,0.08)] text-xs font-mono ${
                      isOpen
                        ? "bg-[#10B981] text-[#09090B] border-transparent rotate-90"
                        : "text-[#71717A]"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 border-t border-[rgba(255,255,255,0.08)] bg-[#09090B]">
                    <p className="text-[#A1A1AA] text-sm leading-relaxed">
                      <span className="font-semibold text-[#10B981] mr-2">A.</span>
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
