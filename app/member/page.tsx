"use client";

import * as React from "react";
import { useEffect, useState, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getSession, isAuthenticated, clearSession } from "@/lib/auth";
import MemberCard from "@/components/member-card";
import { members as membersData } from "@/data/members";

export default function MemberPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [session] = useState<ReturnType<typeof getSession> | null>(() =>
    getSession()
  );

  const member = useMemo(() => {
    if (!session || session.role !== "member") return null;
    return membersData.find((x) => x.handle === session.handle) ?? null;
  }, [session]);

  useEffect(() => {
    if (!isAuthenticated(session) || session.role !== "member") {
      clearSession();
      router.push("/login");
      return;
    }
  }, [session, router, pathname]);

  if (!session || !isAuthenticated(session) || !member) {
    return null;
  }

  return (
    <div className="flex min-h-[calc(100dvh-144px)] items-center justify-center px-8">
      <MemberCard
        id={member.id}
        handle={member.handle}
        email={member.email}
        tier={member.tier}
        joined={member.joined}
        status={member.status}
      />
    </div>
  );
}
