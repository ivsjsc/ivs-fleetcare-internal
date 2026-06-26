import { Badge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { PageSection } from '@/components/page-section';
import { locationTypeLabels } from '@/lib/labels';
import { locations } from '@/mock/locations';

export default function LocationsPage() {
  return (
    <PageSection
      title="Địa điểm vận hành"
      description="Kho, bãi xe, nhà máy và điểm giao nhận nội bộ."
    >
      <DataTable
        columns={[
          { key: 'name', header: 'Tên địa điểm' },
          {
            key: 'type',
            header: 'Loại',
            cell: (location) => (
              <Badge variant="info">{locationTypeLabels[location.type]}</Badge>
            ),
          },
          { key: 'address', header: 'Địa chỉ' },
          { key: 'contactPerson', header: 'Liên hệ' },
          { key: 'contactPhone', header: 'Điện thoại' },
        ]}
        data={locations}
        getRowKey={(location) => location.id}
      />
    </PageSection>
  );
}
