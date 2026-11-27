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
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(160deg,transparent_18%,rgba(0,0,0,0.55)_48%,#000_78%)]"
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

const LINES = [
  { words: ["Smart", "Data."], indent: "" },
  { words: ["Clear", "Voice."], indent: "sm:pl-[1.15em]" },
  { words: ["Stronger", "Connections."], indent: "" },
];

function Word({ w, delay }: { w: string; delay: number }) {
  const dot = w.endsWith(".");
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "108%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease }}
      >
        {dot ? w.slice(0, -1) : w}
        {dot && <span className="-ml-[0.04em] text-sky-500">.</span>}
      </motion.span>
    </span>
  );
}

function Emblem({ priority = false }: { priority?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white bg-gradient-to-b from-white/80 to-white/40 shadow-[0_30px_60px_-30px_rgba(15,41,66,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
      <div className="relative aspect-[5/4]">
        {/* orbit + pulse */}
        <svg aria-hidden viewBox="0 0 200 200" className="orbit absolute left-1/2 top-1/2 h-[118%] w-auto -translate-x-1/2 -translate-y-1/2">
          <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(20,66,107,0.16)" strokeWidth="0.6" strokeDasharray="1.5 5" />
          <circle cx="100" cy="4" r="2.4" fill="#0EA5E9" />
        </svg>
        <div className="pulse-ring absolute left-1/2 top-1/2 h-[70%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/40" />
        <div className="float-y absolute inset-x-[19%] inset-y-[16%] flex items-center justify-center">
          <Image
            src="/Aavd-Logo-Large.png"
            alt="Advance Voice & Data cloud emblem"
            width={1068}
            height={848}
            priority={priority}
            className="h-auto w-full drop-shadow-[0_14px_24px_rgba(15,41,66,0.18)]"
          />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-zinc-200/60 px-5 py-3.5 text-[13px]">
        <span className="flex items-center gap-2 whitespace-nowrap font-semibold text-ink">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-sky-500" />
          Engineers on call
        </span>
        <span className="whitespace-nowrap text-zinc-500 lg:max-xl:hidden">Haslemere, Surrey</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const quote = useQuote();

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-white to-mist">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(to_right,rgba(20,66,107,0.05)_1px,transparent_1px)] [background-size:calc((min(100vw,1240px)-64px)/12)_100%] [background-position:center] [mask-image:linear-gradient(180deg,#000,transparent_85%)]"
      />
      <WaveField />

      <div className="container-x relative flex min-h-[calc(100svh-var(--header-h))] flex-col justify-between gap-14 pb-12 pt-12 lg:pb-14 lg:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center justify-between gap-6 text-[13.5px]"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200/80 bg-white/70 py-1.5 pl-2.5 pr-3.5 font-medium text-navy backdrop-blur">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-sky-500" />
            Haslemere&rsquo;s business communications partner
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="absolute right-8 top-16 hidden w-[230px] lg:block xl:w-[290px]"
        >
          <Emblem priority />
        </motion.div>

        <h1 className="text-[clamp(2.7rem,7.3vw,6.6rem)] font-extrabold leading-[0.96] tracking-tightest text-ink">
          {LINES.map((l, li) => (
            <span key={li} className={`block ${l.indent}`}>
              {l.words.map((w, wi) => (
                <span key={w}>
                  <Word w={w} delay={0.08 + li * 0.12 + wi * 0.06} />
                  {wi < l.words.length - 1 && " "}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="grid gap-10 border-t border-zinc-200/70 pt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
            className="lg:col-span-6"
          >
            <p className="max-w-[30rem] text-[18px] leading-relaxed text-zinc-600 sm:text-[20px]">
              Your trusted local provider for complete business communications and IT solutions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => quote.open()} className="btn-primary group">
                Get a free quotation
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <a href="#services" className="btn-ghost group">
                See all our services
                <ArrowDown size={15} className="text-zinc-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-ink" />
              </a>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="hidden border-t border-zinc-200/70 sm:block lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-8 xl:col-span-3 xl:col-start-10"
          >
            {[
              ["Call us", <a key="p" href={PHONE_HREF} className="tabular-nums transition-colors hover:text-navy">{PHONE_DISPLAY}</a>],
              ["Covering", "Surrey & borders"],
              ["One partner for", "Voice, data & IT"],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex items-baseline justify-between gap-4 border-b border-zinc-200/70 py-3 last:border-0">
                <dt className="text-[13px] text-zinc-500">{k}</dt>
                <dd className="text-[14.5px] font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease }}
            className="mx-auto w-full max-w-[360px] lg:hidden"
          >
            <Emblem />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
