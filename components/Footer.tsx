import Image from "next/image";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const COLS = [
  {
    h: "Services",
    links: [
      ["Business Voice & VoIP", "#services"],
      ["Connectivity & Networking", "#services"],
      ["Managed IT & Security", "#services"],
      ["How we work", "#process"],
    ],
  },
  {
    h: "Company",
    links: [
      ["About us", "#about"],
      ["FAQs", "#faqs"],
      ["Request a quotation", "#contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image
            src="/Aavd-Logo-Large.png"
            alt="Advance Voice & Data"
            width={1068}
            height={848}
            className="h-14 w-auto brightness-0 invert"
          />
          <p className="mt-6 max-w-[34ch] text-[14.5px] leading-relaxed text-white/50">
            Business communications, connectivity and IT for organisations across Surrey, Hampshire and West Sussex.
          </p>
        </div>
        {COLS.map((c) => (
          <nav key={c.h} aria-label={c.h} className="md:col-span-2">
            <p className="eyebrow text-white/35">{c.h}</p>
            <ul className="mt-5 space-y-3">
              {c.links.map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="text-[14px] text-white/70 transition-colors hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="md:col-span-3">
          <p className="eyebrow text-white/35">Talk to us</p>
          <a href={PHONE_HREF} className="mt-5 block tabular-nums text-[20px] font-medium tracking-tight transition-colors hover:text-sky-400">
            {PHONE_DISPLAY}
          </a>
          <p className="mt-2 text-[14px] text-white/50">Haslemere, Surrey</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-3 py-6 tabular-nums text-[11.5px] tracking-tight text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Advance Voice &amp; Data. All rights reserved.</p>
          <p>avad.biz</p>
        </div>
      </div>
    </footer>
  );
}
