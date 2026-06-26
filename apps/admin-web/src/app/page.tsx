import { Button, Card, StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { MetricCard } from '@/components/metric-card';
import { PageSection } from '@/components/page-section';
import {
  dashboardMetrics,
  dispatchOrders,
  maintenanceAlerts,
  vehicles,
} from '@/mock/fleet-data';
import { formatCurrency, formatDateTime } from '@/lib/format';

export default function DashboardPage() {
  const activeOrders = dispatchOrders.filter((order) =>
    ['ASSIGNED', 'DRIVER_ACCEPTED', 'LOADED', 'IN_TRANSIT'].includes(
      order.status,
    ),
  );

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr]">
        <PageSection
          title="Điều hành hôm nay"
          description="Các phiếu đang hoạt động và cần theo dõi."
          action={<Button variant="secondary">Tạo phiếu điều xe</Button>}
        >
          <DataTable
            columns={[
              { key: 'code', header: 'Mã phiếu' },
              { key: 'route', header: 'Tuyến' },
              { key: 'vehicle', header: 'Xe' },
              { key: 'driver', header: 'Tài xế' },
              {
                key: 'status',
                header: 'Trạng thái',
                cell: (order) => <StatusBadge status={order.status} />,
              },
            ]}
            data={activeOrders}
            getRowKey={(order) => order.id}
          />
        </PageSection>

        <Card className="border border-slate-200 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">
                Cảnh báo ưu tiên
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Bảo trì và tín hiệu cần xử lý sớm.
              </p>
            </div>
            <StatusBadge status="PENDING" />
          </div>
          <div className="mt-5 space-y-3">
            {maintenanceAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-md border border-slate-200 bg-slate-50 p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-900">{alert.vehicleCode}</p>
                  <StatusBadge status={alert.status} />
                </div>
                <p className="mt-1 text-sm text-slate-600">{alert.title}</p>
                <p className="mt-2 text-xs font-medium uppercase text-slate-400">
                  Hạn xử lý {formatDateTime(alert.dueAt)}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="border border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-950">
            Tình trạng đội xe
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {vehicles.slice(0, 4).map((vehicle) => (
              <div
                key={vehicle.id}
                className="rounded-md border border-slate-200 p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-950">{vehicle.code}</p>
                  <StatusBadge status={vehicle.status} />
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {vehicle.plateNumber} · {vehicle.driverName}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Cập nhật {formatDateTime(vehicle.lastUpdatedAt)}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <PageSection title="Chi phí gần đây" description="Dữ liệu mock nội bộ.">
          <DataTable
            columns={[
              { key: 'code', header: 'Mã' },
              { key: 'typeLabel', header: 'Loại' },
              { key: 'vehicleCode', header: 'Xe' },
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
            data={dashboardMetrics[0].recentExpenses}
            getRowKey={(expense) => expense.id}
          />
        </PageSection>
      </section>
    </div>
  );
}
