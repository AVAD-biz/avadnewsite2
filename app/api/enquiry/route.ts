import { NextResponse } from "next/server";
import { TOPICS } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const enquiry = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    topic: clean(body.topic, 60),
    message: clean(body.message, 4000),
  };

  if (!enquiry.name || !enquiry.message) {
    return NextResponse.json({ error: "Please add your name and a short message." }, { status: 422 });
  }
  if (!EMAIL_RE.test(enquiry.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  }
  if (!(TOPICS as readonly string[]).includes(enquiry.topic)) enquiry.topic = "New quotation";

  // TODO: deliver the enquiry (e.g. email via Resend/SMTP, or a PSA/helpdesk webhook).
  // Set ENQUIRY_WEBHOOK_URL to forward enquiries as JSON to any endpoint.
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
    }).catch(() => null);
    if (!res?.ok) {
      return NextResponse.json({ error: "We couldn’t send your enquiry just now." }, { status: 502 });
    }
  } else {
    console.info("[enquiry]", enquiry.topic, "from", enquiry.company || enquiry.name);
  }

  return NextResponse.json({ ok: true });
}
