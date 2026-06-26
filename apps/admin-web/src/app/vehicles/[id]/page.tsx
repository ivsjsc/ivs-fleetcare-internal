import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button, Card, StatusBadge } from '@fleetcare/ui';
import { VehicleDetailSections } from '@/components/vehicles/vehicle-detail-sections';
import {
  getFleetVehicleDetail,
  getFleetVehicleStaticParams,
} from '@/lib/fleet-repository';
import { formatDateTime } from '@/lib/format';
import { gpsSourceLabels, signalStatusLabels } from '@/lib/labels';

type VehicleDetailPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return getFleetVehicleStaticParams();
}

export default function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const detail = getFleetVehicleDetail(params.id);

  if (!detail) {
    notFound();
  }

  const { vehicle, driver, currentOrder, expenses, maintenanceAlerts } = detail;

  return (
    <div className="space-y-6">
      <Card className="border border-slate-200 p-5">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <Link
              href="/vehicles"
              className="text-sm font-medium text-navy-700 hover:text-navy-900"
            >
              Danh sách xe
            </Link>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold text-slate-950">
                {vehicle.code} · {vehicle.plateNumber}
              </h2>
              <StatusBadge status={vehicle.status} />
            </div>
            <p className="mt-2 text-sm text-slate-500">
              {vehicle.type} · {vehicle.location} · cập nhật{' '}
              {formatDateTime(vehicle.lastUpdatedAt)}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-3 xl:min-w-[520px]">
            <HeaderStat label="Tài xế" value={vehicle.driverName} />
            <HeaderStat
              label="Nguồn GPS"
              value={gpsSourceLabels[vehicle.gpsSource]}
            />
            <HeaderStat
              label="Tín hiệu"
              value={signalStatusLabels[vehicle.signalStatus]}
            />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button
            disabled
            variant="secondary"
            title="Placeholder mock-only, chưa có điều hướng chuyến hiện tại."
          >
            Xem chuyến hiện tại (chưa triển khai)
          </Button>
          <Button
            disabled
            variant="secondary"
            title="Placeholder mock-only, chưa có tích hợp gọi điện."
          >
            Gọi tài xế (chưa triển khai)
          </Button>
        </div>
      </Card>

      <VehicleDetailSections
        vehicle={vehicle}
        driver={driver}
        currentOrder={currentOrder}
        expenses={expenses}
        maintenanceAlerts={maintenanceAlerts}
      />
    </div>
  );
}

function HeaderStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-950">{value}</p>
    </div>
  );
}
