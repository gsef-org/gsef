"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setSession, ADMIN_PASSWORD } from "@/lib/auth";

type Role = "member" | "admin";

export default function LoginForm({ role }: { role: Role }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const expectedPassword = role === "admin" ? ADMIN_PASSWORD : "gsef-member-2026";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate a brief network round-trip for a static site
    await new Promise((r) => setTimeout(r, 600));

    if (password === expectedPassword) {
      const session = {
        authenticated: true,
        role,
        handle: role === "member" ? password : null,
        memberId: role === "member" ? "GSEF-0001" : null,
      };
      setSession(session);
      router.push(role === "admin" ? "/admin" : "/member");
      router.refresh();
    } else {
      setError("Invalid password. Members: gsef-member-2026  |  Admin: gsef-admin-2026");
      setLoading(false);
    }
  };

  const title = role === "admin" ? "Admin Sign-in" : "Member Sign-in";
  const hint = role === "admin" ? "Admin password: gsef-admin-2026" : "Member password: gsef-member-2026";

  return (
    <div className="flex min-h-[calc(100dvh-144px)] items-center justify-center px-8">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8">
          <Terminal className="w-5 h-5 text-[#10b981]" />
          <span className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">
            gsef-hq — {role === "admin" ? "admin" : "member"}
          </span>
        </div>

        <h2 className="text-display-sm font-display mb-2">{title}</h2>
        <p className="text-[#a9a9a2] text-sm mb-8 max-w-[48ch]">
          Enter the {role} password to access the {role === "admin" ? "member management console" : "membership card"}.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-body text-[#f4f4f2] font-semibold block">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#121214] text-[#f4f4f2] text-sm font-mono focus:border-[#10b981] focus:outline-none transition-colors"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p className="text-[#ef4444] text-xs font-mono leading-relaxed">
              {error}
            </p>
          )}

          <p className="text-[#7a7a74] text-xs text-center mb-6">{hint}</p>

          <Button variant="primary" type="submit" disabled={loading} className="w-full">
            {loading ? "Signing in…" : "Sign in"} <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <p className="text-[#7a7a74] text-xs mt-8 text-center">
          Not a member yet? Apply via{" "}
          <a
            href="https://github.com/gsef-org/.github/issues/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#10b981] hover:text-[#34d399] transition-colors"
          >
            GitHub Issues
          </a>
        </p>
      </div>
    </div>
  );
}
