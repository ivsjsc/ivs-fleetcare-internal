import Link from 'next/link';
import { Button, Card, StatusBadge } from '@fleetcare/ui';
import { FleetVehicle } from '@/lib/fleet-repository';
import { formatDateTime, formatSpeedKmh } from '@/lib/format';
import { gpsSourceLabels, signalStatusLabels } from '@/lib/labels';

type SelectedVehiclePanelProps = {
  vehicle?: FleetVehicle;
};

export function SelectedVehiclePanel({ vehicle }: SelectedVehiclePanelProps) {
  if (!vehicle) {
    return (
      <Card className="border border-slate-200 p-5">
        <p className="text-sm font-medium text-slate-500">Xe đang chọn</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-950">
          Chưa có xe phù hợp
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          Bộ lọc hiện tại không trả về xe nào. Đặt lại bộ lọc để chọn xe trên
          bản đồ mock.
        </p>
        <div className="mt-5 grid gap-2">
          <Button disabled variant="secondary" className="w-full">
            Chưa có hồ sơ để xem
          </Button>
          <Button disabled variant="secondary" className="w-full">
            Chưa triển khai gọi tài xế
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border border-slate-200 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Xe đang chọn</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">
            {vehicle.code}
          </h2>
        </div>
        <StatusBadge status={vehicle.status} />
      </div>

      <div className="mt-5 grid gap-3 text-sm">
        <InfoRow label="Biển số" value={vehicle.plateNumber} />
        <InfoRow label="Mã xe" value={vehicle.code} />
        <InfoRow label="Loại xe" value={vehicle.type} />
        <InfoRow label="Tài xế hiện tại" value={vehicle.driverName} />
        <InfoRow label="Số điện thoại tài xế" value={vehicle.driverPhone} />
        <InfoRow label="Chuyến hiện tại" value={vehicle.currentOrderCode ?? 'Chưa có'} />
        <InfoRow label="Điểm lấy hàng" value={vehicle.pickupLocation ?? 'Chưa có'} />
        <InfoRow label="Điểm giao hàng" value={vehicle.dropoffLocation ?? 'Chưa có'} />
        <InfoRow label="Tốc độ" value={formatSpeedKmh(vehicle.speedKmh)} />
        <InfoRow label="Cập nhật cuối" value={formatDateTime(vehicle.lastUpdatedAt)} />
        <InfoRow label="Nguồn định vị" value={gpsSourceLabels[vehicle.gpsSource]} />
        <InfoRow label="Trạng thái tín hiệu" value={signalStatusLabels[vehicle.signalStatus]} />
      </div>

      <div className="mt-5 grid gap-2">
        <Link
          href={`/vehicles/${vehicle.id}`}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-navy-600 px-4 text-sm font-medium text-white transition hover:bg-navy-700"
        >
          Xem chi tiết xe
        </Link>
        <Button
          disabled
          variant="secondary"
          className="w-full"
          title="Placeholder mock-only, chưa có điều hướng chuyến hiện tại."
        >
          Xem chuyến hiện tại (chưa triển khai)
        </Button>
        <Button
          disabled
          variant="secondary"
          className="w-full"
          title="Placeholder mock-only, chưa có tích hợp gọi điện."
        >
          Gọi tài xế (chưa triển khai)
        </Button>
      </div>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-2 last:border-b-0">
      <span className="text-slate-500">{label}</span>
      <span className="max-w-[190px] text-right font-medium text-slate-900">
        {value}
      </span>
    </div>
  );
}
