"use client";

import { Code2, Zap, Users as UsersIcon, Globe } from "lucide-react";

const activities = [
  {
    title: "OSS 共同開発",
    en: "OSS Collaborative Development",
    icon: Code2,
    body:
      "GitHub を中心としたオープンソースソフトウェア・Webツールの企画・開発。世界に向けたプロダクトを学生の手でつくります。",
  },
  {
    title: "技術交流・ハッカソン",
    en: "Tech Exchange & Hackathon",
    icon: Zap,
    body:
      "オンラインLT会、コードレビュー会、世代を超えたチーム開発。知見を共有し合い、実践的な開発力を養います。",
  },
  {
    title: "非エンジニアとの共創",
    en: "Co-creation Beyond Engineering",
    icon: UsersIcon,
    body:
      "UI/UXデザイン、ドキュメント作成、企画・広報など多様なスキルの融合。エンジニア以外の学生も参加できる場です。",
  },
  {
    title: "グローバル連携",
    en: "Global Collaboration",
    icon: Globe,
    body:
      "GSEF 本部を通じた海外の学生開発者との交流・国際プロジェクト参画。世界と繋がる経験を提供します。",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="pt-24 pb-32">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FAFAFA] mb-3 tracking-tight">
            主な活動内容<span className="text-[#10B981]"> / Activities</span>
          </h2>
          <p className="text-xl text-[#10B981]/90 font-medium tracking-tight uppercase">
            What we do
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {activities.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#111114] p-6 hover:border-[rgba(16,185,129,0.3)] transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-[#10B981] mb-5 border border-[rgba(16,185,129,0.15)] bg-[rgba(16,185,129,0.05)] group-hover:bg-[#10B981]/10 transition-colors">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-lg font-bold text-[#FAFAFA] mb-2 tracking-tight">
                  {item.title}
                </h3>
                <span className="text-xs text-[#10B981]/80 uppercase tracking-wider font-medium block mb-3">
                  {item.en}
                </span>
                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                  {item.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
