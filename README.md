# Advance Voice & Data — avad.biz

Marketing site for Advance Voice & Data, a Haslemere-based MSP. Next.js (App Router) · Tailwind CSS · Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Structure
- `app/page.tsx` — page composition (Hero → About → Capabilities → Process → FAQs → Contact)
- `components/` — sections, quote drawer, enquiry form
- `lib/site.ts` — phone number, enquiry topics, service list
- `app/api/enquiry/route.ts` — validates enquiries. Set `ENQUIRY_WEBHOOK_URL` to forward them as JSON (email service, helpdesk, Zapier, etc.); without it they are only logged.

Motion uses `transform`/`opacity` only and respects `prefers-reduced-motion`.
