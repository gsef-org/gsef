"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getSession, isAuthenticated, clearSession } from "@/lib/auth";
import { members as membersData, type Member, type MemberTier, type MemberStatus } from "@/data/members";

export default function AdminPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [session] = useState<ReturnType<typeof getSession> | null>(() =>
    getSession()
  );
  const [members, setMembers] = useState<Member[]>(() => [...membersData]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<{
    handle: string;
    name: string;
    email: string;
    tier: MemberTier;
    status: MemberStatus;
  }>({
    handle: "",
    name: "",
    email: "",
    tier: "Regular Member",
    status: "active",
  });

  useEffect(() => {
    if (!isAuthenticated(session) || session.role !== "admin") {
      clearSession();
      router.push("/login");
      return;
    }
  }, [session, router, pathname]);

  if (!session || !isAuthenticated(session) || session.role !== "admin") {
    return null;
  }

  const tiers: { value: string; label: string }[] = [
    { value: "Regular Member", label: "Regular Member" },
    { value: "Associate Member", label: "Associate Member" },
    { value: "Supporting Member & Supporting Officer", label: "Supporting Member & Supporting Officer" },
  ];

  const nextId = () => {
    const max = members.reduce((m, x) => {
      const n = parseInt(x.id.split("-")[1] || "0", 10);
      return n > m ? n : m;
    }, 0);
    return `GSEF-${String(max + 1).padStart(4, "0")}`;
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.handle || !form.name || !form.email) return;
    const newMember: Member = {
      id: nextId(),
      handle: form.handle,
      name: form.name,
      email: form.email,
      tier: form.tier,
      joined: new Date().toISOString().slice(0, 10),
      status: form.status,
    };
    setMembers([...members, newMember]);
    setForm({ handle: "", name: "", email: "", tier: "Regular Member", status: "active" });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.handle || !form.name || !form.email || !editing) return;
    setMembers(
      members.map((m) =>
        m.id === editing ? { ...m, handle: form.handle, name: form.name, email: form.email, tier: form.tier, status: form.status } : m
      )
    );
    setEditing(null);
    setForm({ handle: "", name: "", email: "", tier: "Regular Member", status: "active" });
  };

  const handleEdit = (m: Member) => {
    setEditing(m.id);
    setForm({ handle: m.handle, name: m.name, email: m.email, tier: m.tier, status: m.status });
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Remove this member?")) return;
    setMembers(members.filter((m) => m.id !== id));
    if (editing === id) setEditing(null);
  };

  const handleToggleStatus = (id: string) => {
    setMembers(
      members.map((m) => (m.id === id ? { ...m, status: m.status === "active" ? "inactive" : "active" } : m))
    );
  };

  return (
    <div className="flex min-h-[calc(100dvh-144px)] flex-col px-8">
      <div className="mx-auto max-w-7xl w-full flex-1">
        <div className="flex items-center gap-2 mb-8">
          <span className="w-5 h-5 text-[#10b981]">●</span>
          <span className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">
            gsef-hq — admin
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-end mb-8">
          <div className="flex-1">
            <h2 className="text-display-md font-display">Member Management</h2>
            <p className="text-[#a9a9a2] text-sm mt-1">
              Add, edit, and manage GSEF members. Data is held in memory for this static demo.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                clearSession();
                router.push("/");
              }}
              className="inline-flex items-center gap-2 text-xs font-body text-[#7a7a74] hover:text-[#ef4444] transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Add member form */}
        <form onSubmit={handleAdd} className="border border-[rgba(255,255,255,0.06)] bg-[#121214] rounded-xl p-6 mb-8 grid md:grid-cols-4 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Handle</label>
            <input
              value={form.handle}
              onChange={(e) => setForm({ ...form, handle: e.target.value })}
              className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
              placeholder="kai"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
              placeholder="kai"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm font-mono focus:border-[#10b981] focus:outline-none"
              placeholder="handle@ryopc.org"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Tier</label>
            <select
              value={form.tier}
              onChange={(e) => setForm({ ...form, tier: e.target.value as MemberTier })}
              className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
            >
              {tiers.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#121214] text-[#f4f4f2] text-sm font-medium hover:bg-[#1a1a1d] hover:border-[rgba(255,255,255,0.14)] transition-colors"
          >
            Add member
          </button>
        </form>

        {/* Member table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="pb-4 text-left text-xs font-body text-[#7a7a74] uppercase tracking-wider">ID</th>
                <th className="pb-4 text-left text-xs font-body text-[#7a7a74] uppercase tracking-wider">Handle</th>
                <th className="pb-4 text-left text-xs font-body text-[#7a7a74] uppercase tracking-wider">Name</th>
                <th className="pb-4 text-left text-xs font-body text-[#7a7a74] uppercase tracking-wider">Email</th>
                <th className="pb-4 text-left text-xs font-body text-[#7a7a74] uppercase tracking-wider">Tier</th>
                <th className="pb-4 text-center text-xs font-body text-[#7a7a74] uppercase tracking-wider">Status</th>
                <th className="pb-4 text-right text-xs font-body text-[#7a7a74] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.04)]">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-[#1a1a1d]/40 transition-colors">
                  <td className="py-4 text-xs font-mono text-[#f4f4f2]">{m.id}</td>
                  <td className="py-4 text-sm font-mono text-[#f4f4f2]">{m.handle}</td>
                  <td className="py-4 text-sm text-[#a9a9a2]">{m.name}</td>
                  <td className="py-4 text-sm font-mono text-[#a9a9a2]">{m.email}</td>
                  <td className="py-4 text-xs text-[#f4f4f2]">{m.tier}</td>
                  <td className="py-4 text-center">
                    <button
                      onClick={() => handleToggleStatus(m.id)}
                      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded border text-[10px] font-mono font-bold ${
                        m.status === "active"
                          ? "border-[#10b981]/20 bg-[#10b981]/05 text-[#10b981]"
                          : "border-[rgba(255,255,255,0.08)] bg-transparent text-[#7a7a74]"
                      }`}
                    >
                      {m.status === "active" ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                          active
                        </>
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7a7a74]" />
                          inactive
                        </>
                      )}
                    </button>
                  </td>
                  <td className="py-4 text-right">
                    {editing === m.id ? (
                      <>
                        <button
                          onClick={handleSave}
                          className="px-2 py-1 rounded border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981] text-[10px] font-mono font-bold hover:bg-[#10b981]/20 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditing(null);
                            setForm({ handle: "", name: "", email: "", tier: "Regular Member", status: "active" });
                          }}
                          className="ml-2 px-2 py-1 rounded border border-[rgba(255,255,255,0.08)] bg-transparent text-[#7a7a74] text-[10px] font-mono hover:bg-[#1a1a1d] transition-colors"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(m)}
                          className="px-2 py-1 rounded border border-[rgba(255,255,255,0.08)] bg-transparent text-[#a9a9a2] text-[10px] font-mono hover:text-[#10b981] hover:border-[#10b981]/30 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(m.id)}
                          className="ml-2 px-2 py-1 rounded border border-[rgba(255,255,255,0.08)] bg-transparent text-[#7a7a74] text-[10px] font-mono hover:text-[#ef4444] hover:border-[#ef4444]/30 transition-colors"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Edit form (inline when editing) */}
        {editing && (
          <div className="mt-8 border border-[rgba(255,255,255,0.06)] bg-[#121214] rounded-xl p-6">
            <h3 className="text-sm font-body text-[#f4f4f2] font-semibold mb-4">Editing member</h3>
            <form onSubmit={handleSave} className="grid md:grid-cols-4 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Handle</label>
                <input
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Email</label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm font-mono focus:border-[#10b981] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Tier</label>
                <select
                  value={form.tier}
              onChange={(e) => setForm({ ...form, tier: e.target.value as MemberTier })}
                  className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
                >
                  {tiers.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-body text-[#7a7a74] uppercase tracking-wider font-semibold">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as MemberStatus })}
                  className="px-3 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#0a0a0b] text-[#f4f4f2] text-sm focus:border-[#10b981] focus:outline-none"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <button type="submit" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981] text-sm font-medium hover:bg-[#10b981]/20 transition-colors">
                Save changes
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setForm({ handle: "", name: "", email: "", tier: "Regular Member", status: "active" });
                }}
                className="ml-3 flex items-center gap-2 px-4 py-2 rounded-lg border border-[rgba(255,255,255,0.08)] bg-transparent text-[#7a7a74] text-sm font-medium hover:bg-[#1a1a1d] hover:border-[rgba(255,255,255,0.14)] transition-colors"
              >
                Cancel
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
