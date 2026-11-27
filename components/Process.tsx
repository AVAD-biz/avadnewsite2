"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const STEPS = [
  {
    t: "Audit & Discovery",
    d: "We start with a site visit or call, mapping your lines, contracts, network and devices. You get a plain-English summary of what’s working, what isn’t and where you’re overpaying.",
    items: ["Contract & cost review", "Network and device survey", "Written recommendations"],
  },
  {
    t: "Tailored Deployment",
    d: "We design around your business, schedule work around your hours and handle suppliers, number porting and cut-over—so your team keeps working throughout.",
    items: ["Fixed, itemised quotation", "Out-of-hours cut-overs", "Staff handover & training"],
  },
  {
    t: "Responsive Ongoing Support",
    d: "One number for voice, data and IT. Proactive monitoring and patching catch issues early, and when you call you reach engineers who already know your setup.",
    items: ["Monitoring & patching", "Direct line to local engineers", "Regular reviews as you grow"],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Process() {
  return (
    <section id="process" className="relative bg-mist py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionLabel index="03">How we work</SectionLabel>
            <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.04] tracking-tightest text-ink">
              A calm, considered
              <span className="block text-zinc-400">switch—then steady care.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[16px] leading-relaxed text-zinc-600">
              Changing providers shouldn&rsquo;t be a leap of faith. Every engagement follows the same three steps, with
              no surprises on cost or timing.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-0">
          {/* connecting line, drawn on scroll via scaleX */}
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1.4, ease }}
            className="absolute left-0 right-0 top-[19px] hidden h-px origin-left bg-gradient-to-r from-sky-500 via-navy/30 to-zinc-300 md:block"
          />
          {STEPS.map((s, i) => (
            <motion.li
              key={s.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.16, ease }}
              className="group relative md:pr-10"
            >
              <div className="relative flex items-center">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white tabular-nums text-[12px] font-medium text-navy shadow-[0_0_0_6px_#F8FAFC] transition-all duration-300 group-hover:border-sky-500 group-hover:text-sky-600">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 text-[24px] font-bold tracking-[-0.025em] text-ink">{s.t}</h3>
              <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.7] text-zinc-600">{s.d}</p>
              <ul className="mt-7 space-y-2.5 border-t border-zinc-200/80 pt-6">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-[14px] font-medium text-ink/80">
                    <Check size={14} strokeWidth={2.5} className="text-sky-500" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
