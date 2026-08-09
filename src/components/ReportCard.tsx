import type { Report } from '@/lib/content';

export function ReportCard({ report }: { report: Report }) {
  return (
    <div className="flex items-center justify-between gap-4 border border-border rounded-md px-5 py-4 bg-surface">
      <div>
        <p className="text-xs font-semibold tracking-[0.08em] uppercase text-accent mb-1">
          {report.type} &middot; {report.year}
        </p>
        <p className="font-serif text-lg text-ink">{report.title}</p>
      </div>
      {report.href ? (
        <a href={report.href} className="text-sm font-semibold text-ink link-underline shrink-0">
          View PDF
        </a>
      ) : (
        <span className="text-sm text-muted shrink-0">Coming soon</span>
      )}
    </div>
  );
}
