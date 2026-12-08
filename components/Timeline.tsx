import type { TimelineEntry } from "@/lib/Timeline";

const badgeStyles = {
  education: "bg-butter text-ink/70",
  experience: "bg-ink text-white",
} as const;

export default function TimelineCard({ entry }: { entry: TimelineEntry }) {
  const { kind, range, title, org, location, score, highlight, points, tags } =
    entry;

  return (
    <article
      data-card
      className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_24px_60px_-32px_rgba(42,40,80,0.35)] backdrop-blur md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${badgeStyles[kind]}`}
        >
          {kind}
        </span>
        <span className="font-mono text-xs text-ink/40">{range}</span>
      </div>

      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        {title}
      </h3>
      <p className="mt-1 text-sm text-ink/55">
        {org}
        {location ? ` · ${location}` : ""}
      </p>

      {points && points.length > 0 && (
        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-ink/70">
          {points.map((p) => (
            <li key={p} className="flex gap-3">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-ink/40" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}

      {(score || highlight || (tags && tags.length > 0)) && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {score && (
            <span className="rounded-full bg-butter/70 px-3 py-1 text-xs text-ink/60">
              {score.label}{" "}
              <strong className="font-semibold text-ink">
                <span
                  data-count={score.value}
                  data-decimals={score.decimals ?? 0}
                >
                  {score.value.toFixed(score.decimals ?? 0)}
                </span>
                {score.suffix ?? ""}
              </strong>
            </span>
          )}
          {highlight && (
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">
              ★ {highlight}
            </span>
          )}
          {tags?.map((t) => (
            <span
              key={t}
              className="rounded-full border border-ink/10 px-3 py-1 text-xs text-ink/60"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
