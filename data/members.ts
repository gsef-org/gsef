export type MemberTier = "Regular Member" | "Associate Member" | "Supporting Member & Supporting Officer";
export type MemberStatus = "active" | "inactive";

export interface Member {
  id: string;
  handle: string;
  name: string;
  email: string;
  tier: MemberTier;
  joined: string;
  status: MemberStatus;
}

export const members: Member[] = [
  {
    id: "GSEF-0001",
    handle: "kai",
    name: "kai",
    email: "kai@ryopc.org",
    tier: "Regular Member",
    joined: "2026-12-25",
    status: "active",
  },
  {
    id: "GSEF-0002",
    handle: "ryo",
    name: "Ryo",
    email: "ryo@ryopc.org",
    tier: "Associate Member",
    joined: "2026-12-25",
    status: "active",
  },
];
