"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useQuote } from "@/lib/quote-context";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";

export default function QuoteDrawer() {
  const { isOpen, close, topic } = useQuote();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("input,button")?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]" onClick={close} />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[560px] flex-col overflow-y-auto border-l border-zinc-200/70 bg-gradient-to-b from-white to-mist"
          >
            <div className="flex items-start justify-between gap-6 border-b border-zinc-200/70 px-6 py-6 sm:px-10">
              <div>
                <p className="eyebrow text-sky-600">Free quotation</p>
                <h2 id="quote-title" className="mt-2 text-[26px] font-bold tracking-[-0.03em] text-ink">
                  Let&rsquo;s look at your setup.
                </h2>
                <p className="mt-2 text-[14.5px] text-zinc-600">
                  Prefer to talk?{" "}
                  <a href={PHONE_HREF} className="tabular-nums font-medium text-ink underline decoration-zinc-300 underline-offset-4 hover:decoration-sky-500">
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 text-ink transition hover:border-zinc-400 active:scale-95"
              >
                <X size={18} />
              </button>
            </div>
            <div className="px-6 py-8 sm:px-10">
              <EnquiryForm defaultTopic={topic} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
