import { Card } from '@fleetcare/ui';

export default function MapLoading() {
  return (
    <div className="space-y-5">
      <section className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index} className="border border-slate-200 p-4">
            <div className="h-4 w-24 rounded bg-slate-100" />
            <div className="mt-3 h-8 w-14 rounded bg-slate-100" />
          </Card>
        ))}
      </section>
      <section className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)_360px]">
        <Card className="h-96 border border-slate-200 p-4" />
        <Card className="min-h-[440px] border border-slate-200 p-4 md:min-h-[640px]" />
        <Card className="h-96 border border-slate-200 p-4" />
      </section>
    </div>
  );
}
