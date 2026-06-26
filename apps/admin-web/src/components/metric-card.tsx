import { Card } from '@fleetcare/ui';
import { DashboardMetric } from '@/mock/fleet-data';

export function MetricCard({ metric }: { metric: DashboardMetric }) {
  return (
    <Card className="border border-slate-200 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{metric.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">
            {metric.value}
          </p>
        </div>
        <span
          className={[
            'rounded-full px-2.5 py-1 text-xs font-semibold',
            metric.tone === 'good'
              ? 'bg-green-100 text-green-700'
              : metric.tone === 'warning'
                ? 'bg-yellow-100 text-yellow-700'
                : metric.tone === 'danger'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-blue-100 text-blue-700',
          ].join(' ')}
        >
          {metric.change}
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-500">{metric.description}</p>
    </Card>
  );
}
