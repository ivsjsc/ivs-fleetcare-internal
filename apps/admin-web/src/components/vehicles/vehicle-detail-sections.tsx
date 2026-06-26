import { Badge, Card, StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatSpeedKmh,
} from '@/lib/format';
import {
  expenseTypeLabels,
  gpsSourceLabels,
  maintenanceTypeLabels,
  signalStatusLabels,
} from '@/lib/labels';
import { FleetVehicle, FleetVehicleDetail } from '@/lib/fleet-repository';

type VehicleDetailSectionsProps = {
  vehicle: FleetVehicle;
  driver: FleetVehicleDetail['driver'];
  currentOrder: FleetVehicleDetail['currentOrder'];
  expenses: FleetVehicleDetail['expenses'];
  maintenanceAlerts: FleetVehicleDetail['maintenanceAlerts'];
};

const sections = [
  'Tổng quan',
  'Chuyến đi',
  'Định vị',
  'Chi phí',
  'Bảo trì',
  'Hồ sơ xe',
];

export function VehicleDetailSections({
  vehicle,
  driver,
  currentOrder,
  expenses,
  maintenanceAlerts,
}: VehicleDetailSectionsProps) {
  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto rounded-lg border border-slate-200 bg-white p-2">
        {sections.map((section, index) => (
          <span
            key={section}
            className={[
              'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium',
              index === 0
                ? 'bg-navy-700 text-white'
                : 'bg-slate-100 text-slate-600',
            ].join(' ')}
          >
            {section}
          </span>
        ))}
      </div>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.85fr]">
        <Card className="border border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-950">Tổng quan</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <InfoCard label="Biển số" value={vehicle.plateNumber} />
            <InfoCard label="Loại xe" value={vehicle.type} />
            <InfoCard label="Tài xế" value={driver?.name ?? vehicle.driverName} />
            <InfoCard label="Điện thoại" value={driver?.phone ?? vehicle.driverPhone} />
            <InfoCard label="Vị trí hiện tại" value={vehicle.location} />
            <InfoCard label="Tốc độ" value={formatSpeedKmh(vehicle.speedKmh)} />
          </div>
        </Card>

        <Card className="border border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-950">
            Trạng thái định vị
          </h2>
          <div className="mt-4 space-y-3">
            <DetailRow label="Nguồn định vị" value={gpsSourceLabels[vehicle.gpsSource]} />
            <DetailRow
              label="Trạng thái tín hiệu"
              value={signalStatusLabels[vehicle.signalStatus]}
            />
            <DetailRow label="Tọa độ" value={`${vehicle.latitude}, ${vehicle.longitude}`} />
            <DetailRow label="Cập nhật cuối" value={formatDateTime(vehicle.lastUpdatedAt)} />
          </div>
        </Card>
      </section>

      <Card className="border border-slate-200 p-5">
        <h2 className="text-lg font-semibold text-slate-950">Chuyến đi</h2>
        {currentOrder ? (
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <InfoCard label="Mã phiếu" value={currentOrder.code} />
            <InfoCard label="Tuyến" value={currentOrder.route} />
            <div className="rounded-md border border-slate-200 p-3">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Trạng thái
              </p>
              <div className="mt-2">
                <StatusBadge status={currentOrder.status} />
              </div>
            </div>
            <InfoCard label="Điểm lấy hàng" value={vehicle.pickupLocation ?? 'Chưa có'} />
            <InfoCard label="Điểm giao hàng" value={vehicle.dropoffLocation ?? 'Chưa có'} />
            <InfoCard label="Lịch chạy" value={formatDateTime(currentOrder.scheduledAt)} />
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-500">
            Xe chưa có phiếu điều xe đang hoạt động.
          </p>
        )}
      </Card>

      <section className="grid gap-5 xl:grid-cols-2">
        <Card className="border border-slate-200 p-5">
          <h2 className="mb-4 text-lg font-semibold text-slate-950">Chi phí</h2>
          <DataTable
            columns={[
              { key: 'code', header: 'Mã' },
              {
                key: 'type',
                header: 'Loại',
                cell: (expense) => expenseTypeLabels[expense.type],
              },
              {
                key: 'amount',
                header: 'Số tiền',
                cell: (expense) => formatCurrency(expense.amount),
              },
              {
                key: 'status',
                header: 'Trạng thái',
                cell: (expense) => <StatusBadge status={expense.status} />,
              },
            ]}
            data={expenses}
            getRowKey={(expense) => expense.id}
            emptyMessage="Xe này chưa có chi phí mock."
          />
        </Card>

        <Card className="border border-slate-200 p-5">
          <h2 className="mb-4 text-lg font-semibold text-slate-950">Bảo trì</h2>
          <DataTable
            columns={[
              { key: 'title', header: 'Nội dung' },
              {
                key: 'type',
                header: 'Loại',
                cell: (alert) => maintenanceTypeLabels[alert.type],
              },
              {
                key: 'dueAt',
                header: 'Hạn',
                cell: (alert) => formatDate(alert.dueAt),
              },
              {
                key: 'status',
                header: 'Trạng thái',
                cell: (alert) => <StatusBadge status={alert.status} />,
              },
            ]}
            data={maintenanceAlerts}
            getRowKey={(alert) => alert.id}
            emptyMessage="Xe này chưa có cảnh báo bảo trì mock."
          />
        </Card>
      </section>

      <Card className="border border-slate-200 p-5">
        <h2 className="text-lg font-semibold text-slate-950">Hồ sơ xe</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="info">{vehicle.type}</Badge>
          <Badge variant="default">{vehicle.plateNumber}</Badge>
          <Badge variant="default">Mã nội bộ {vehicle.code}</Badge>
          <Badge variant="default">Mock data</Badge>
        </div>
      </Card>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-200 p-3">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 font-medium text-slate-950">{value}</p>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="max-w-[220px] text-right text-sm font-medium text-slate-950">
        {value}
      </span>
    </div>
  );
}
