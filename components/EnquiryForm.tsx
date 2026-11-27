"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF, TOPICS, type Topic } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-md border border-zinc-300/80 bg-white px-3.5 py-3 text-[15px] text-ink placeholder:text-zinc-400 transition-[border-color,box-shadow] duration-200 hover:border-zinc-400 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-500/10";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-center justify-between text-[13px] font-semibold text-ink">
      {children}
      {optional && <span className="font-mono text-[10.5px] font-normal uppercase tracking-[0.12em] text-zinc-400">Optional</span>}
    </label>
  );
}

export default function EnquiryForm({ defaultTopic = "New quotation" }: { defaultTopic?: Topic }) {
  const uid = useId();
  const [topic, setTopic] = useState<Topic>(defaultTopic);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => setTopic(defaultTopic), [defaultTopic]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-start py-10"
          role="status"
        >
          <CheckCircle2 size={28} className="text-sky-500" />
          <p className="mt-5 text-[22px] font-bold tracking-[-0.02em] text-ink">Thanks—your enquiry is with us.</p>
          <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-zinc-600">
            A member of the team will be in touch shortly. If it&rsquo;s urgent, call us on{" "}
            <a href={PHONE_HREF} className="font-mono font-medium text-ink underline decoration-zinc-300 underline-offset-4 hover:decoration-sky-500">
              {PHONE_DISPLAY}
            </a>
            .
          </p>
          <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-8">
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate={false} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor={`${uid}-name`}>Your name</Label>
              <input id={`${uid}-name`} name="name" required autoComplete="name" className={field} placeholder="Jane Smith" />
            </div>
            <div>
              <Label htmlFor={`${uid}-company`} optional>
                Company
              </Label>
              <input id={`${uid}-company`} name="company" autoComplete="organization" className={field} placeholder="Smith & Co Ltd" />
            </div>
            <div>
              <Label htmlFor={`${uid}-email`}>Email</Label>
              <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" className={field} placeholder="jane@smithco.co.uk" />
            </div>
            <div>
              <Label htmlFor={`${uid}-phone`} optional>
                Phone
              </Label>
              <input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" className={field} placeholder="01428 …" />
            </div>
          </div>

          <fieldset>
            <legend className="mb-2.5 text-[13px] font-semibold text-ink">What can we help with?</legend>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <label key={t} className="cursor-pointer">
                  <input
                    type="radio"
                    name="topic"
                    value={t}
                    checked={topic === t}
                    onChange={() => setTopic(t)}
                    className="peer sr-only"
                  />
                  <span className="inline-block rounded-full border border-zinc-300/80 px-3.5 py-1.5 text-[13px] font-medium text-zinc-600 transition-all duration-200 hover:border-zinc-400 hover:text-ink active:scale-[0.97] peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500 peer-focus-visible:ring-offset-2">
                    {t}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <Label htmlFor={`${uid}-msg`}>Tell us a little about your setup</Label>
            <textarea
              id={`${uid}-msg`}
              name="message"
              required
              rows={4}
              className={`${field} resize-y`}
              placeholder="e.g. 12 staff in one office, an old phone system, broadband keeps dropping…"
            />
          </div>

          {/* honeypot */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

          {status === "error" && (
            <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700">
              {error} You can also call us on {PHONE_DISPLAY}.
            </p>
          )}

          <div className="flex flex-col-reverse items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[34ch] text-[12.5px] leading-relaxed text-zinc-500">
              We&rsquo;ll only use your details to respond to this enquiry.
            </p>
            <button type="submit" disabled={status === "sending"} className="btn-primary group w-full disabled:opacity-70 sm:w-auto">
              {status === "sending" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send enquiry
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
