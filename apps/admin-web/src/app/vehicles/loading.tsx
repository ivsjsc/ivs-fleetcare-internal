import { Card } from '@fleetcare/ui';

export default function VehiclesLoading() {
  return (
    <Card className="border border-slate-200 p-5">
      <div className="h-5 w-32 rounded bg-slate-100" />
      <div className="mt-2 h-4 w-72 max-w-full rounded bg-slate-100" />
      <div className="mt-5 space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-10 rounded bg-slate-100" />
        ))}
      </div>
    </Card>
  );
}
