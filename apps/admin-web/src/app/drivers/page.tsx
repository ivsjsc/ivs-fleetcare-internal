import { StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { PageSection } from '@/components/page-section';
import { getFleetCollections } from '@/lib/fleet-repository';

export const dynamic = 'force-dynamic';

export default async function DriversPage() {
  const { drivers } = await getFleetCollections();

  return (
    <PageSection
      title="Danh sách tài xế"
      description="Thông tin liên hệ, bằng lái và xe đang được phân công."
    >
      <DataTable
        columns={[
          { key: 'name', header: 'Tài xế' },
          { key: 'phone', header: 'Số điện thoại' },
          { key: 'licenseNumber', header: 'Bằng lái' },
          { key: 'assignedVehicle', header: 'Xe phân công' },
          { key: 'activeOrderCode', header: 'Phiếu hiện tại' },
          {
            key: 'status',
            header: 'Trạng thái',
            cell: (driver) => <StatusBadge status={driver.status} />,
          },
        ]}
        data={drivers}
        getRowKey={(driver) => driver.id}
      />
    </PageSection>
  );
}
