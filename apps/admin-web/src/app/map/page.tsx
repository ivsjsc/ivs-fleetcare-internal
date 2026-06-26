import { Card, StatusBadge } from '@fleetcare/ui';
import { PageSection } from '@/components/page-section';
import { gpsSourceLabels } from '@/lib/labels';
import { vehicles } from '@/mock/vehicles';

const markerPositions = [
  'left-[22%] top-[36%]',
  'left-[48%] top-[52%]',
  'left-[67%] top-[31%]',
  'left-[72%] top-[68%]',
  'left-[36%] top-[66%]',
];

export default function MapPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Card className="min-h-[620px] overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">
              Bản đồ xe trực tuyến
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Placeholder mock, chưa kết nối bản đồ hoặc GPS realtime.
            </p>
          </div>
          <StatusBadge status="ONLINE" />
        </div>
        <div className="relative min-h-[552px] bg-slate-100">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#dbe4ee_1px,transparent_1px),linear-gradient(#dbe4ee_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute inset-8 rounded-lg border border-slate-300 bg-white/45" />
          {vehicles.map((vehicle, index) => (
            <div
              key={vehicle.id}
              className={`absolute ${markerPositions[index]} rounded-md border border-navy-200 bg-white px-3 py-2 shadow-sm`}
            >
              <p className="text-sm font-semibold text-navy-900">{vehicle.code}</p>
              <p className="text-xs text-slate-500">{vehicle.speedKmh} km/h</p>
            </div>
          ))}
        </div>
      </Card>

      <PageSection
        title="Xe đang theo dõi"
        description="Dữ liệu vị trí mô phỏng cho giao diện quản trị."
      >
        <div className="space-y-3">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="rounded-md border border-slate-200 bg-white p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-950">
                  {vehicle.code} · {vehicle.plateNumber}
                </p>
                <StatusBadge status={vehicle.signalStatus} />
              </div>
              <p className="mt-1 text-sm text-slate-600">{vehicle.location}</p>
              <p className="mt-2 text-xs text-slate-500">
                {gpsSourceLabels[vehicle.gpsSource]} · {vehicle.driverName}
              </p>
            </div>
          ))}
        </div>
      </PageSection>
    </div>
  );
}
