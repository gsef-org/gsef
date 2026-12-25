"use client";

const rules = [
  {
    key: "board",
    label: "Student-majority board",
    value: "active",
    detail:
      "More than half of directors are students elected from Regular Members; student-led operation guaranteed.",
  },
  {
    key: "ratification",
    label: "Two-step GA ratification",
    value: "required",
    detail:
      "Bylaw changes and expulsion pass the board, then the General Assembly: checks and balances.",
  },
  {
    key: "emergency",
    label: "Emergency temporary rules",
    value: "7-day auto-freeze",
    detail:
      "Provisional rules enacted by board resolution lapse automatically after 7 days.",
  },
  {
    key: "patrol",
    label: "Patrol committee",
    value: "deployed",
    detail:
      "Field moderators protect community safety; early detection and response to issues.",
  },
  {
    key: "discipline",
    label: "Graduated discipline",
    value: "1-month min.",
    detail:
      "Stepped actions for violations, with a minimum one-month restriction period.",
  },
  {
    key: "recall",
    label: "GA recall right",
    value: "unanimous",
    detail:
      "The General Assembly may recall the entire board by unanimous vote.",
  },
];

export default function Governance() {
  return (
    <section id="governance" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="text-display-md font-display">Governance</h2>
          <p className="lead text-[#a9a9a2]">
            GSEF&rsquo;s governance runs as protocol: transparent, student-led, and checked at every step.
          </p>
        </div>

        <div className="protocol-block">
          <div className="protocol-header">
            <span className="w-4 h-4 text-[#10b981]">●</span>
            <span className="text-xs font-body text-[#f4f4f2] font-semibold uppercase tracking-wider">
              governance.status
            </span>
          </div>
          <div className="protocol-body">
            {rules.map((rule) => (
              <p key={rule.key} className="protocol-line">
                <span className="protocol-key">{rule.label}</span>
                <span className="protocol-val protocol-accent">{rule.value}</span>
                <span className="protocol-val"> {rule.detail}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
