export default function SectionLabel({
  index,
  children,
  tone = "light",
}: {
  index: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const muted = tone === "dark" ? "text-sky-300/70" : "text-zinc-400";
  const text = tone === "dark" ? "text-white/70" : "text-navy";
  const rule = tone === "dark" ? "bg-white/15" : "bg-zinc-300";
  return (
    <div className={`eyebrow flex items-center gap-3 ${text}`}>
      <span className={muted}>{index}</span>
      <span aria-hidden className={`h-px w-8 ${rule}`} />
      <span>{children}</span>
    </div>
  );
}
