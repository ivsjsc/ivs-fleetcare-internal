import { Button, StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { PageSection } from '@/components/page-section';
import { getFleetCollections } from '@/lib/fleet-repository';
import { formatDateTime } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function DispatchOrdersPage() {
  const { dispatchOrders } = await getFleetCollections();

  return (
    <PageSection
      title="Danh sách phiếu điều xe"
      description="Theo dõi tuyến, xe, tài xế và trạng thái điều phối."
      action={<Button>Tạo phiếu mới</Button>}
    >
      <DataTable
        columns={[
          { key: 'code', header: 'Mã phiếu' },
          { key: 'route', header: 'Tuyến' },
          { key: 'cargo', header: 'Hàng hóa/công việc' },
          { key: 'vehicle', header: 'Xe' },
          { key: 'driver', header: 'Tài xế' },
          {
            key: 'scheduledAt',
            header: 'Lịch chạy',
            cell: (order) => formatDateTime(order.scheduledAt),
          },
          {
            key: 'status',
            header: 'Trạng thái',
            cell: (order) => <StatusBadge status={order.status} />,
          },
        ]}
        data={dispatchOrders}
        getRowKey={(order) => order.id}
      />
    </PageSection>
  );
}
