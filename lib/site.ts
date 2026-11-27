export const PHONE_DISPLAY = "01428 778899";
export const PHONE_HREF = "tel:+441428778899";

export const TOPICS = [
  "New quotation",
  "Business Voice & VoIP",
  "Connectivity & Networking",
  "Managed IT & Security",
  "Existing customer support",
  "Report a fault",
  "Billing query",
] as const;

export type Topic = (typeof TOPICS)[number];

export const SERVICES = [
  {
    id: "voice",
    href: "#services",
    title: "Business Voice & VoIP",
    blurb: "3CX and modern cloud telephony",
    topic: "Business Voice & VoIP" as Topic,
  },
  {
    id: "connectivity",
    href: "#services",
    title: "Connectivity & Networking",
    blurb: "Broadband, leased lines, Wi‑Fi and routing",
    topic: "Connectivity & Networking" as Topic,
  },
  {
    id: "it",
    href: "#services",
    title: "Managed IT & Security",
    blurb: "Microsoft 365, endpoint security and RMM",
    topic: "Managed IT & Security" as Topic,
  },
];
