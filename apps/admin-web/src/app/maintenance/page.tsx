import { StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { PageSection } from '@/components/page-section';
import { formatCurrency, formatDateTime } from '@/lib/format';
import { maintenanceTypeLabels } from '@/lib/labels';
import { maintenanceAlerts } from '@/mock/maintenance-alerts';

export default function MaintenancePage() {
  return (
    <PageSection
      title="Bảo trì"
      description="Lịch kiểm tra, sửa chữa và cảnh báo bảo trì sắp đến hạn."
    >
      <DataTable
        columns={[
          { key: 'vehicleCode', header: 'Xe' },
          { key: 'title', header: 'Nội dung' },
          {
            key: 'type',
            header: 'Loại',
            cell: (alert) => maintenanceTypeLabels[alert.type],
          },
          {
            key: 'dueAt',
            header: 'Hạn xử lý',
            cell: (alert) => formatDateTime(alert.dueAt),
          },
          {
            key: 'costEstimate',
            header: 'Ước tính',
            cell: (alert) => formatCurrency(alert.costEstimate),
          },
          {
            key: 'status',
            header: 'Trạng thái',
            cell: (alert) => <StatusBadge status={alert.status} />,
          },
        ]}
        data={maintenanceAlerts}
        getRowKey={(alert) => alert.id}
      />
    </PageSection>
  );
}
