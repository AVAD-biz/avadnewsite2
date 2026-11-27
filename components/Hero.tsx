"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useQuote } from "@/lib/quote-context";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

/* A sweeping ribbon: two cubic edges whose separation varies, giving the twisted-band look. */
function ribbon(a: number, b: number, t: number, bend: number) {
  return [
    `M -200 ${a}`,
    `C 320 ${a - bend * 0.25}, 860 ${b + bend}, 1640 ${b}`,
    `L 1640 ${b + t * 0.35}`,
    `C 900 ${b + bend + t * 1.7}, 360 ${a - bend * 0.25 + t * 0.9}, -200 ${a + t}`,
    "Z",
  ].join(" ");
}

const LAYERS = [
  { d: ribbon(980, 120, 190, 170), from: "#E0F2FE", to: "#38BDF8", o: 0.55, dur: "26s", x0: "-3%", x1: "2%", y0: "1%", y1: "-2%", r1: "1deg" },
  { d: ribbon(900, -40, 120, 230), from: "#FFFFFF", to: "#7DD3FC", o: 0.65, dur: "21s", x0: "2%", x1: "-3%", y0: "-1%", y1: "2%", r1: "-1.2deg", delay: "-6s" },
  { d: ribbon(1080, 300, 240, 120), from: "#BAE6FD", to: "#0EA5E9", o: 0.42, dur: "30s", x0: "-1%", x1: "3%", y0: "2%", y1: "0%", r1: "0.8deg", delay: "-11s" },
  { d: ribbon(760, -180, 70, 260), from: "#FFFFFF", to: "#BAE6FD", o: 0.8, dur: "18s", x0: "1%", x1: "-2%", y0: "0%", y1: "-2%", r1: "1.4deg", delay: "-3s" },
];

const STREAKS = [
  { top: "38%", left: "8%", dur: "7.5s", delay: "0s", rot: -27 },
  { top: "56%", left: "0%", dur: "9s", delay: "-3.2s", rot: -24 },
  { top: "70%", left: "18%", dur: "8.2s", delay: "-5.6s", rot: -30 },
  { top: "28%", left: "30%", dur: "10s", delay: "-1.4s", rot: -22 },
];

function WaveField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.35)_32%,#000_62%)] max-lg:[mask-image:linear-gradient(180deg,rgba(0,0,0,0.25)_0%,#000_70%)]"
    >
      {LAYERS.map((l, i) => (
        <div
          key={i}
          className="wave-layer"
          style={
            {
              "--dur": l.dur,
              "--delay": l.delay ?? "0s",
              "--x0": l.x0,
              "--x1": l.x1,
              "--y0": l.y0,
              "--y1": l.y1,
              "--r1": l.r1,
              opacity: l.o,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id={`rg${i}`} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor={l.from} stopOpacity="0" />
                <stop offset="45%" stopColor={l.from} stopOpacity="0.9" />
                <stop offset="100%" stopColor={l.to} stopOpacity="1" />
              </linearGradient>
            </defs>
            <path d={l.d} fill={`url(#rg${i})`} />
          </svg>
        </div>
      ))}
      {STREAKS.map((s, i) => (
        <div key={i} className="absolute inset-0" style={{ transform: `rotate(${s.rot}deg)` }}>
          <span
            className="streak"
            style={{ top: s.top, left: s.left, "--dur": s.dur, "--delay": s.delay } as React.CSSProperties}
          />
        </div>
      ))}
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

const CHIPS = [
  { k: "Voice", v: "3CX cloud PBX", pos: "left-[-2%] top-[7%]", d: 0.9 },
  { k: "Link", v: "Leased line · symmetrical", pos: "right-[-8%] top-[15%]", d: 1.05 },
  { k: "Endpoints", v: "Protected & patched", pos: "left-[8%] bottom-[7%]", d: 1.2 },
];

export default function Hero() {
  const quote = useQuote();
  const lines = ["Smart Data.", "Clear Voice.", "Stronger Connections."];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-white to-mist">
      {/* faint engineering grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(20,66,107,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,66,107,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_30%_40%,#000_10%,transparent_70%)]"
      />
      <WaveField />

      <div className="container-x relative grid min-h-[calc(100svh-var(--header-h))] items-center gap-16 py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-zinc-200/80 bg-white/70 py-1.5 pl-2.5 pr-3.5 text-navy backdrop-blur"
          >
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-sky-500" />
            <span className="hidden sm:inline">Managed service provider · </span>Haslemere, Surrey
          </motion.div>

          <h1 className="mt-8 text-[clamp(2.6rem,6.4vw,5.4rem)] font-extrabold leading-[0.98] tracking-tightest text-ink">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.11, ease }}
                >
                  {line.slice(0, -1)}
                  <span className="-ml-[0.05em] text-sky-500">.</span>
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-8 max-w-[30rem] text-[17px] leading-relaxed text-zinc-600 sm:text-[18px]"
          >
            Your trusted local provider for complete business communications and IT solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button type="button" onClick={() => quote.open()} className="btn-primary group">
              Get a free quotation
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
            <a href="#services" className="btn-ghost group">
              See all our services
              <ArrowDown size={15} className="text-zinc-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-ink" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-14 grid max-w-xl grid-cols-2 border-t border-zinc-200/70 pt-6 sm:grid-cols-3"
          >
            {[
              ["Call", <a key="p" href={PHONE_HREF} className="hover:text-navy">{PHONE_DISPLAY}</a>],
              ["Covering", "Surrey & borders"],
              ["Services", "Voice · Data · IT"],
            ].map(([k, v], i) => (
              <div key={String(k)} className={`py-1 ${i === 2 ? "hidden sm:block" : ""} ${i > 0 ? "sm:border-l sm:border-zinc-200/70 sm:pl-5" : ""} ${i === 1 ? "border-l border-zinc-200/70 pl-5" : ""}`}>
                <dt className="eyebrow text-zinc-400">{k}</dt>
                <dd className="mt-1.5 font-mono text-[13px] font-medium text-ink">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto w-full max-w-[480px] lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            className="relative aspect-square"
          >
            {/* glow + pulse rings */}
            <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0)_70%)]" />
            <div className="pulse-ring absolute inset-[14%] rounded-full border border-sky-400/40" />
            <div className="pulse-ring absolute inset-[14%] rounded-full border border-sky-400/30 [animation-delay:-2.4s]" />
            <div className="absolute inset-[18%] rounded-full border border-navy/10" />

            <div className="float-y absolute inset-[16%] flex items-center justify-center">
              <Image
                src="/Aavd-Logo-Large.png"
                alt="Advance Voice & Data cloud emblem"
                width={1068}
                height={848}
                priority
                className="h-auto w-full drop-shadow-[0_18px_30px_rgba(15,41,66,0.18)]"
              />
            </div>

            {CHIPS.map((c) => (
              <motion.div
                key={c.k}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: c.d, ease }}
                className={`absolute hidden sm:block ${c.pos}`}
              >
                <div className="flex items-center gap-2.5 rounded-lg border border-white/80 bg-white/75 px-3 py-2 shadow-[0_10px_30px_-12px_rgba(15,41,66,0.35)] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-400">{c.k}</span>
                  <span className="text-[12.5px] font-semibold text-ink">{c.v}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
