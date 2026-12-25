"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] bg-[#0a0a0b]">
      <div className="mx-auto max-w-7xl w-full px-8 sm:px-8 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="GSEF logo" className="w-8 h-8 rounded-md block" />
              <span className="text-[20px] font-bold text-[#f4f4f2] tracking-tight font-display">GSEF</span>
            </div>
            <p className="text-[#a9a9a2] text-sm leading-relaxed max-w-xs">
              Global Student Engineers Federation (GSEF) is the world headquarters of the student engineers
              federation. Its first official regional chapter is JSEF (Japan Student Engineers Federation /
              https://jsef.ryopc.org). Technical and domain support by ryopc.org.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[#f4f4f2] uppercase tracking-wider text-[#7a7a74]">
              Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com/gsef-org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#a9a9a2] hover:text-[#10b981] transition-colors"
                >
                  GitHub Organization
                </a>
              </li>
              <li>
                <a
                  href="https://jsef.ryopc.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#a9a9a2] hover:text-[#10b981] transition-colors"
                >
                  JSEF Japan Chapter
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[#f4f4f2] uppercase tracking-wider text-[#7a7a74]">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-[#a9a9a2]">
                support@ryopc.org
              </li>
              <li className="text-sm text-[#a9a9a2]">Privacy &amp; Security</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.06)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#7a7a74] text-xs">
            © 2026 Global Student Engineers Federation (GSEF). JSEF Japan Chapter — 1st Regional Chapter
            of GSEF.
          </p>
          <div className="flex items-center gap-6 text-[#7a7a74] text-xs">
            <a
              href="/privacy"
              className="hover:text-[#10b981] transition-colors"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="hover:text-[#10b981] transition-colors"
            >
              Terms
            </a>
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#10b981]" />
              ryopc.org technical &amp; domain support
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
