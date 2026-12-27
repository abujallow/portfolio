import { ArrowRight } from "lucide-react";

export default function ExperienceImpact({ impact }) {
  const { label, context, beforeDays, afterDays, before, after } = impact;
  const reduction = beforeDays && (100 * (beforeDays - afterDays) / beforeDays).toFixed(1);

  return (
    <figure className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-black/30 px-4 py-3">
      <figcaption className="text-sm font-semibold text-slate-200">
        {label}
        <span className="mt-1 block font-normal text-slate-400">
          {context || `≈ ${reduction}% less processing time`}
        </span>
      </figcaption>
      <dl className="relative grid w-full max-w-64 grid-cols-[1fr_1.45fr] items-center gap-2 tabular-nums">
        <div>
          <dt className="text-xs text-slate-400">Before</dt>
          <dd className="mt-1 font-semibold text-slate-200 sm:text-lg">{before || `${beforeDays} days`}</dd>
        </div>
        <div className="text-right">
          <dt className="text-xs text-slate-400"><ArrowRight aria-hidden size={18} className="absolute left-[39%] top-1/2 -translate-y-1/2 text-slate-500" />After</dt>
          <dd className="mt-1 font-semibold text-emerald-300 sm:text-lg">{after || `${afterDays} days`}</dd>
        </div>
      </dl>
    </figure>
  );
}
