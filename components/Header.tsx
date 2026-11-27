"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { useQuote } from "@/lib/quote-context";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type Topic } from "@/lib/site";

type MenuItem = { label: string; desc: string; href?: string; topic?: Topic };

const SERVICE_ITEMS: MenuItem[] = [
  ...SERVICES.map((s) => ({ label: s.title, desc: s.blurb, href: `#services?${s.id}` })),
  { label: "How we work", desc: "Audit, deployment and ongoing care", href: "#process" },
];

const CUSTOMER_ITEMS: MenuItem[] = [
  { label: "Raise a support request", desc: "Logged and triaged by our engineers", topic: "Existing customer support" },
  { label: "Report a fault", desc: "Lines, broadband or phone system issues", topic: "Report a fault" },
  { label: "Billing query", desc: "Invoices, contracts and changes", topic: "Billing query" },
  { label: `Call ${PHONE_DISPLAY}`, desc: "Speak directly to the team", href: PHONE_HREF },
];

function selectService(href: string) {
  // "#services?voice" → scroll to services and tell the tabs which pillar to show
  const [hash, id] = href.split("?");
  if (id) window.dispatchEvent(new CustomEvent("avad:service", { detail: id }));
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
}

function Dropdown({ label, items, onPick }: { label: string; items: MenuItem[]; onPick: (i: MenuItem) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        clearTimeout(timer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        timer.current = setTimeout(() => setOpen(false), 140);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center gap-1 rounded-md px-3 py-2 text-[14px] font-medium text-ink/80 transition-colors hover:text-ink"
      >
        {label}
        <ChevronDown
          size={14}
          strokeWidth={2.25}
          className={`text-ink/40 transition-transform duration-300 ease-out ${open ? "rotate-180 text-ink" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-2"
          >
            <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white/95 p-1.5 shadow-[0_24px_48px_-16px_rgba(11,18,24,0.22)] backdrop-blur-xl">
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onPick(item);
                  }}
                  className="group/item flex w-full items-start justify-between gap-4 rounded-lg px-3.5 py-3 text-left transition-colors hover:bg-mist"
                >
                  <span>
                    <span className="block text-[14px] font-semibold text-ink">{item.label}</span>
                    <span className="mt-0.5 block text-[12.5px] text-zinc-500">{item.desc}</span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="mt-0.5 shrink-0 -translate-x-1 text-zinc-300 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:text-sky-500 group-hover/item:opacity-100"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const quote = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const pick = (item: MenuItem) => {
    setMobileOpen(false);
    if (item.topic) return quote.open(item.topic);
    if (!item.href) return;
    if (item.href.startsWith("tel:")) {
      window.location.href = item.href;
      return;
    }
    selectService(item.href);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-zinc-200/70 bg-white/80 shadow-[0_1px_0_rgba(11,18,24,0.02),0_8px_24px_-18px_rgba(11,18,24,0.25)] backdrop-blur-xl"
          : "border-transparent bg-white/60 backdrop-blur-md"
      }`}
    >
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-sky-500"
      />
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Advance Voice & Data — home">
          <Image src="/Aavd-Logo-Large.png" alt="Advance Voice & Data" width={1068} height={848} priority className="h-12 w-auto" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <a href="#about" className="rounded-md px-3 py-2 text-[14px] font-medium text-ink/80 transition-colors hover:text-ink">
            About Us
          </a>
          <Dropdown label="Services" items={SERVICE_ITEMS} onPick={pick} />
          <a href="#faqs" className="rounded-md px-3 py-2 text-[14px] font-medium text-ink/80 transition-colors hover:text-ink">
            FAQs
          </a>
          <Dropdown label="Customer Area" items={CUSTOMER_ITEMS} onPick={pick} />
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={PHONE_HREF}
            className="group flex items-center gap-2 tabular-nums text-[13px] font-medium tracking-tight text-ink transition-colors hover:text-navy"
          >
            <Phone size={14} className="text-zinc-400 transition-colors group-hover:text-sky-500" />
            {PHONE_DISPLAY}
          </a>
          <button type="button" onClick={() => quote.open()} className="btn-primary px-4 py-2.5 text-[13px]">
            Contact Us
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 text-ink transition active:scale-95 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.nav
              aria-label="Mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36 }}
              className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white px-6 pb-8 pt-5"
            >
              <div className="flex items-center justify-between">
                <Image src="/Aavd-Logo-Large.png" alt="Advance Voice & Data" width={1068} height={848} className="h-10 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 active:scale-95"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <a href="#about" onClick={() => setMobileOpen(false)} className="mt-8 border-b border-zinc-200/70 py-4 text-[17px] font-semibold">
                About Us
              </a>
              <p className="eyebrow mt-6 text-zinc-400">Services</p>
              {SERVICE_ITEMS.map((i) => (
                <button key={i.label} onClick={() => pick(i)} className="border-b border-zinc-200/70 py-3.5 text-left text-[15px] font-medium">
                  {i.label}
                </button>
              ))}
              <a href="#faqs" onClick={() => setMobileOpen(false)} className="mt-2 border-b border-zinc-200/70 py-4 text-[17px] font-semibold">
                FAQs
              </a>
              <p className="eyebrow mt-6 text-zinc-400">Customer Area</p>
              {CUSTOMER_ITEMS.map((i) => (
                <button key={i.label} onClick={() => pick(i)} className="border-b border-zinc-200/70 py-3.5 text-left text-[15px] font-medium">
                  {i.label}
                </button>
              ))}
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a href={PHONE_HREF} className="btn-ghost w-full tabular-nums">
                  <Phone size={15} /> {PHONE_DISPLAY}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    quote.open();
                  }}
                  className="btn-primary w-full"
                >
                  Contact Us
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
