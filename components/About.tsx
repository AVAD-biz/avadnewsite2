import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const STATS = [
  {
    k: "Base",
    big: "Haslemere",
    body: "Local engineers covering Surrey, Hampshire and West Sussex—remote first, on site when it matters.",
  },
  {
    k: "Scope",
    big: "End-to-end",
    body: "Voice, connectivity and IT from one accountable partner. No finger-pointing between suppliers.",
  },
  {
    k: "Care",
    big: "Proactive",
    body: "Monitoring, patching and regular reviews that catch problems before your team notices them.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-zinc-200/70 bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="01">About Advance Voice &amp; Data</SectionLabel>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.04] tracking-tightest text-ink">
                Big-company capability.
                <span className="block text-zinc-400">Small-business attention.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <Reveal delay={0.08}>
              <p className="text-[19px] font-medium leading-[1.55] text-ink sm:text-[21px]">
                We help local businesses communicate better. Based in Haslemere, we bring the technical depth of a
                national provider with the responsiveness you only get from people who know your name.
              </p>
              <p className="mt-6 text-[16px] leading-[1.75] text-zinc-600">
                Reliable phones and connectivity are the backbone of every successful business. That&rsquo;s why we
                tailor every solution to how you actually work—giving honest advice, fair pricing and support that
                doesn&rsquo;t end at installation. Most of our clients stay with us for the long term, and that&rsquo;s
                exactly how we like it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid border-y border-zinc-200/70 sm:mt-24 md:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal
              key={s.k}
              delay={i * 0.08}
              className={`group relative py-10 md:px-8 md:py-12 ${i > 0 ? "border-t border-zinc-200/70 md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 h-px w-0 bg-sky-500 transition-[width] duration-500 ease-out group-hover:w-full md:left-auto"
              />
              <p className="eyebrow text-zinc-400">
                <span className="text-sky-500">0{i + 1}</span> &nbsp;{s.k}
              </p>
              <p className="mt-5 text-[34px] font-bold leading-none tracking-tightest text-navy sm:text-[40px]">{s.big}</p>
              <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-zinc-600">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
