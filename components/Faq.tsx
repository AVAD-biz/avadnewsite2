"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const FAQS = [
  {
    q: "How disruptive is switching to you?",
    a: "Very little. We plan cut-overs around your working hours, port your existing numbers and, wherever possible, run old and new services side by side—so your phones and internet keep working throughout.",
  },
  {
    q: "Can we keep our existing phone numbers?",
    a: "In almost all cases, yes. We handle the porting process end to end with your current provider and confirm the switch-over date with you in advance.",
  },
  {
    q: "What does the PSTN switch-off mean for us?",
    a: "Openreach is retiring the UK’s analogue phone and ISDN network, with the national switch-off due to complete by January 2027. We’ll identify anything that still relies on it—phone lines, alarms, lift lines, card terminals—and move it to a digital alternative before you’re affected.",
  },
  {
    q: "How quickly do you respond to support requests?",
    a: "Requests are logged and acknowledged as soon as they reach us during business hours, then prioritised by impact. Anything that stops you trading—lost phones or internet—goes straight to the top of the queue. Your support agreement sets out response times in writing.",
  },
  {
    q: "Broadband or a leased line—which do we need?",
    a: "It depends on how many people rely on the connection and what downtime would cost you. Full-fibre broadband suits most small offices; a leased line gives guaranteed, symmetrical speeds and faster repair targets for busier or business-critical sites. We’ll check what’s available at your address and recommend honestly.",
  },
  {
    q: "Can you take over from our current IT provider?",
    a: "Yes. We agree a handover plan, document your systems, accounts and licences, and take responsibility once access is transferred—without leaving gaps in cover along the way.",
  },
  {
    q: "Do you only work with businesses in Haslemere?",
    a: "We’re based in Haslemere and support organisations across Surrey, Hampshire and West Sussex. Much of our support is delivered remotely, with engineers on site whenever a visit is the right call.",
  },
];

function Item({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
  return (
    <div className="border-b border-zinc-200/80">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group flex w-full items-start justify-between gap-6 py-6 text-left"
        >
          <span
            className={`text-[17px] font-semibold tracking-[-0.015em] transition-colors sm:text-[18px] ${
              open ? "text-ink" : "text-ink/75 group-hover:text-ink"
            }`}
          >
            {q}
          </span>
          <span
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              open ? "rotate-45 border-ink bg-ink text-white" : "border-zinc-300 text-zinc-500 group-hover:border-ink/50 group-hover:text-ink"
            }`}
          >
            <Plus size={14} strokeWidth={2.25} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[62ch] pb-7 pr-12 text-[15.5px] leading-[1.75] text-zinc-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="border-t border-zinc-200/70 bg-white py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
            <Reveal>
              <SectionLabel index="04">FAQs</SectionLabel>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tightest text-ink">
                Straight answers.
              </h2>
              <p className="mt-5 max-w-[34ch] text-[16px] leading-relaxed text-zinc-600">
                The questions businesses ask us most before switching. Can&rsquo;t see yours?
              </p>
              <a
                href={PHONE_HREF}
                className="group mt-8 inline-flex items-baseline gap-3 border-b border-zinc-300 pb-1 transition-colors hover:border-sky-500"
              >
                <span className="eyebrow text-zinc-400">Call</span>
                <span className="tabular-nums text-[18px] font-medium tracking-tight text-ink">{PHONE_DISPLAY}</span>
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.06} className="border-t border-zinc-200/80 lg:col-span-7 lg:col-start-6">
          {FAQS.map((f, i) => (
            <Item key={f.q} id={`faq-${i}`} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
