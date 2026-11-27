"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PhoneCall, Network, ShieldCheck } from "lucide-react";
import { useQuote } from "@/lib/quote-context";
import type { Topic } from "@/lib/site";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const PILLARS = [
  {
    id: "voice",
    icon: PhoneCall,
    title: "Business Voice & VoIP",
    short: "3CX & cloud telephony",
    topic: "Business Voice & VoIP" as Topic,
    cta: "Discuss your phones",
    lead: "Replace ageing phone systems with 3CX and modern cloud telephony that follows your team—desk, mobile or browser.",
    note: "Ready for the Openreach PSTN & ISDN switch-off.",
    features: [
      ["3CX, hosted or on-site", "Licensing, deployment and day-to-day management of 3CX, sized to your team."],
      ["Keep your numbers", "We manage the port and agree the cut-over date with you in advance."],
      ["Call flows that fit", "Ring groups, queues, out-of-hours routing and voicemail-to-email, built around how you work."],
      ["Any device", "Desk handsets, mobile and desktop apps provisioned and ready on day one."],
    ],
    stack: ["3CX", "SIP trunking", "Number porting", "Call recording", "Teams integration"],
  },
  {
    id: "connectivity",
    icon: Network,
    title: "Connectivity & Networking",
    short: "Lines, Wi‑Fi & routing",
    topic: "Connectivity & Networking" as Topic,
    cta: "Check your connectivity",
    lead: "Fast, resilient connections and properly engineered networks—from the line into the building to the Wi‑Fi on every floor.",
    note: "Availability checked at your exact address.",
    features: [
      ["Business broadband", "Full-fibre and FTTC options with static IPs and business-grade fault handling."],
      ["Leased lines", "Dedicated, symmetrical, uncontended bandwidth with SLA-backed repair for critical sites."],
      ["Managed Wi‑Fi & switching", "UniFi and TP-Link Omada networks designed, installed and centrally managed."],
      ["Routing & failover", "DrayTek routing with VPNs, VLANs and 4G/5G backup, so a cut cable doesn’t stop the day."],
    ],
    stack: ["FTTP", "Leased lines", "UniFi", "TP-Link Omada", "DrayTek", "4G/5G failover"],
  },
  {
    id: "it",
    icon: ShieldCheck,
    title: "Managed IT & Security",
    short: "Microsoft 365, security & RMM",
    topic: "Managed IT & Security" as Topic,
    cta: "Talk about your IT",
    lead: "Day-to-day IT handled properly: secure identities, protected devices and systems patched before problems start.",
    note: "One support line for voice, data and IT.",
    features: [
      ["Microsoft 365 & Entra ID", "Tenant setup, licensing, MFA and conditional access, with identities managed in Entra ID."],
      ["Endpoint protection", "Bitdefender GravityZone across every laptop, desktop and server, monitored centrally."],
      ["Patching & remote management", "Action1 RMM keeps Windows and third-party apps current, with remote help on demand."],
      ["Migrations & automation", "Email, file and tenant migrations, plus workflow automation that removes repetitive admin."],
    ],
    stack: ["Microsoft 365", "Entra ID", "Bitdefender GravityZone", "Action1", "Data migration", "Automation"],
  },
];

export default function Capabilities() {
  const quote = useQuote();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = PILLARS[active];

  useEffect(() => {
    const onPick = (e: Event) => {
      const idx = PILLARS.findIndex((x) => x.id === (e as CustomEvent<string>).detail);
      if (idx >= 0) setActive(idx);
    };
    window.addEventListener("avad:service", onPick);
    return () => window.removeEventListener("avad:service", onPick);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + PILLARS.length) % PILLARS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-gradient-to-b from-navy-deep to-[#0A1724] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60 [background:radial-gradient(60%_50%_at_85%_0%,rgba(56,189,248,0.14),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:80px_100%]"
      />

      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="02" tone="dark">
              Core capabilities
            </SectionLabel>
            <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.04] tracking-tightest">
              Three disciplines.
              <span className="block text-white/45">One accountable partner.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[16px] leading-relaxed text-white/60">
              Most businesses juggle a phone supplier, a broadband provider and an IT company. We bring them together
              so there&rsquo;s one number to call and one team responsible.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div role="tablist" aria-orientation="vertical" aria-label="Capabilities" onKeyDown={onKey} className="flex flex-col lg:col-span-4">
            {PILLARS.map((x, i) => {
              const on = i === active;
              const Icon = x.icon;
              return (
                <button
                  key={x.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${x.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${x.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative flex items-center gap-4 border-t border-white/10 py-6 pl-5 pr-2 text-left transition-colors duration-300 last:border-b ${
                    on ? "text-white" : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="cap-indicator"
                      className="absolute inset-y-0 left-0 w-[2px] bg-sky-400"
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                  <span className="font-mono text-[11px] tracking-[0.14em] text-white/35">0{i + 1}</span>
                  <span className="flex-1">
                    <span className="block text-[18px] font-semibold tracking-[-0.015em]">{x.title}</span>
                    <span className="mt-1 block font-mono text-[11.5px] uppercase tracking-[0.1em] text-white/40">{x.short}</span>
                  </span>
                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    className={`shrink-0 transition-all duration-300 ${on ? "text-sky-400" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`}
                  />
                </button>
              );
            })}
          </div>

          <div className="relative lg:col-span-8">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-6 shadow-[0_1px_0_rgba(255,255,255,0.06)_inset] sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={p.id}
                  id={`panel-${p.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${p.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="max-w-[40ch] text-[21px] font-medium leading-[1.45] tracking-[-0.01em] text-white sm:text-[24px]">
                    {p.lead}
                  </p>

                  <dl className="mt-10 grid border-t border-white/10 sm:grid-cols-2">
                    {p.features.map(([t, d], i) => (
                      <motion.div
                        key={t}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.06 * i + 0.08 }}
                        className={`border-b border-white/10 py-6 ${i % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6"}`}
                      >
                        <dt className="flex items-center gap-2 text-[15px] font-semibold text-white">
                          <span className="h-1 w-1 rounded-full bg-sky-400" />
                          {t}
                        </dt>
                        <dd className="mt-2 text-[14.5px] leading-relaxed text-white/55">{d}</dd>
                      </motion.div>
                    ))}
                  </dl>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11.5px] tracking-tight text-white/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-white/40">{p.note}</p>
                    <button
                      type="button"
                      onClick={() => quote.open(p.topic)}
                      className="btn group bg-white text-ink hover:-translate-y-px hover:bg-sky-50"
                    >
                      {p.cta}
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
