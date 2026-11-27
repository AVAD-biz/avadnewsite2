"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Topic } from "./site";
import QuoteDrawer from "@/components/QuoteDrawer";

type QuoteCtx = {
  open: (topic?: Topic) => void;
  close: () => void;
  isOpen: boolean;
  topic: Topic;
};

const Ctx = createContext<QuoteCtx | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [topic, setTopic] = useState<Topic>("New quotation");

  const open = useCallback((t?: Topic) => {
    setTopic(t ?? "New quotation");
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ open, close, isOpen, topic }), [open, close, isOpen, topic]);

  return (
    <MotionConfig reducedMotion="user">
      <Ctx.Provider value={value}>
        {children}
        <QuoteDrawer />
      </Ctx.Provider>
    </MotionConfig>
  );
}

export function useQuote() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
  return ctx;
}
