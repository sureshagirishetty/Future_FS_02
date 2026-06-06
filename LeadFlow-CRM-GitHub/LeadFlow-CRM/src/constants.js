// All shared constants used across the CRM

export const STATUSES = ["New", "Contacted", "Converted"];

export const STATUS_COLORS = {
  New:       { bg: "#1e3a5f", text: "#60a5fa", dot: "#3b82f6" },
  Contacted: { bg: "#3d2a00", text: "#fbbf24", dot: "#f59e0b" },
  Converted: { bg: "#064e3b", text: "#34d399", dot: "#10b981" },
};

export const SOURCES = [
  "Website Form",
  "LinkedIn",
  "Referral",
  "Cold Outreach",
  "Social Media",
  "Other",
];

export const INITIAL_LEADS = [
  {
    id: 1,
    name: "Priya Sharma",
    email: "priya@techcorp.in",
    source: "Website Form",
    status: "New",
    notes: "Interested in enterprise plan",
    createdAt: "2026-05-20",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    email: "rahul@startup.io",
    source: "LinkedIn",
    status: "Contacted",
    notes: "Follow up next week",
    createdAt: "2026-05-22",
  },
  {
    id: 3,
    name: "Ananya Iyer",
    email: "ananya@designs.co",
    source: "Referral",
    status: "Converted",
    notes: "Closed deal — annual plan",
    createdAt: "2026-05-25",
  },
];
