import { StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { PageSection } from '@/components/page-section';
import { formatDateTime } from '@/lib/format';
import { gpsSourceLabels } from '@/lib/labels';
import { vehicles } from '@/mock/vehicles';

export default function VehiclesPage() {
  return (
    <PageSection
      title="Danh sách xe"
      description="Hồ sơ xe, nguồn GPS, trạng thái khai thác và tín hiệu."
    >
      <DataTable
        columns={[
          { key: 'code', header: 'Mã xe' },
          { key: 'plateNumber', header: 'Biển số' },
          { key: 'type', header: 'Loại xe' },
          { key: 'driverName', header: 'Tài xế' },
          {
            key: 'gpsSource',
            header: 'Nguồn GPS',
            cell: (vehicle) => gpsSourceLabels[vehicle.gpsSource],
          },
          {
            key: 'status',
            header: 'Trạng thái',
            cell: (vehicle) => <StatusBadge status={vehicle.status} />,
          },
          {
            key: 'signalStatus',
            header: 'Tín hiệu',
            cell: (vehicle) => <StatusBadge status={vehicle.signalStatus} />,
          },
          {
            key: 'lastUpdatedAt',
            header: 'Cập nhật',
            cell: (vehicle) => formatDateTime(vehicle.lastUpdatedAt),
          },
        ]}
        data={vehicles}
        getRowKey={(vehicle) => vehicle.id}
      />
    </PageSection>
  );
}
