import type { ImpactMetric as ImpactMetricType } from '@/lib/content';

export function ImpactMetric({ metric }: { metric: ImpactMetricType }) {
  return (
    <div className="border-t border-white/15 pt-5">
      <p className="font-serif text-4xl md:text-5xl text-surface">
        {metric.value !== null ? `${metric.value.toLocaleString()}${metric.suffix ?? ''}` : '—'}
      </p>
      <p className="mt-2 text-sm text-white/60 max-w-[220px]">{metric.label}</p>
    </div>
  );
}
