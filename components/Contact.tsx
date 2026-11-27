import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import EnquiryForm from "./EnquiryForm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const DETAILS = [
  ["Office", "Haslemere, Surrey"],
  ["Coverage", "Surrey · Hampshire · West Sussex"],
  ["Services", "Voice · Connectivity · Managed IT"],
];

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-gradient-to-b from-navy-deep to-ink py-24 text-white sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background:radial-gradient(50%_60%_at_0%_100%,rgba(56,189,248,0.12),transparent_70%)]"
      />
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <SectionLabel index="05" tone="dark">
            Quotation &amp; contact
          </SectionLabel>
          <h2 className="mt-6 text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-tightest">
            Let&rsquo;s talk about
            <span className="block text-white/45">your setup.</span>
          </h2>
          <p className="mt-6 max-w-[38ch] text-[16px] leading-relaxed text-white/60">
            Tell us what you have today and where it&rsquo;s letting you down. We&rsquo;ll come back with honest advice and
            a clear, itemised quotation—no obligation.
          </p>

          <a
            href={PHONE_HREF}
            className="group mt-10 inline-flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-5 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/[0.07]"
          >
            <span>
              <span className="eyebrow block text-white/40">Call the team</span>
              <span className="mt-1 block tabular-nums text-[26px] font-medium tracking-tight">{PHONE_DISPLAY}</span>
            </span>
            <ArrowUpRight size={20} className="text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400" />
          </a>

          <dl className="mt-12 border-t border-white/10">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
                <dt className="eyebrow text-white/40">{k}</dt>
                <dd className="text-right text-[14.5px] font-medium text-white/85">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-2xl border border-white/10 bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-10">
            <div className="mb-8 flex items-center justify-between border-b border-zinc-200/70 pb-6">
              <p className="text-[19px] font-bold tracking-[-0.02em]">Request a free quotation</p>
              <span className="eyebrow hidden text-zinc-400 sm:inline">No obligation</span>
            </div>
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
