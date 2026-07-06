import { StatusBadge } from '@fleetcare/ui';
import { DataTable } from '@/components/data-table';
import { PageSection } from '@/components/page-section';
import { getFleetCollections } from '@/lib/fleet-repository';
import { formatCurrency, formatDate } from '@/lib/format';
import { expenseTypeLabels } from '@/lib/labels';

export const dynamic = 'force-dynamic';

export default async function ExpensesPage() {
  const { expenses } = await getFleetCollections();

  return (
    <PageSection
      title="Chi phí vận hành"
      description="Nhiên liệu, cầu đường, phụ cấp và chi phí sửa chữa."
    >
      <DataTable
        columns={[
          { key: 'code', header: 'Mã chi phí' },
          {
            key: 'type',
            header: 'Loại',
            cell: (expense) => expenseTypeLabels[expense.type],
          },
          { key: 'vehicleCode', header: 'Xe' },
          { key: 'driverName', header: 'Tài xế' },
          {
            key: 'amount',
            header: 'Số tiền',
            cell: (expense) => formatCurrency(expense.amount),
          },
          {
            key: 'date',
            header: 'Ngày',
            cell: (expense) => formatDate(expense.date),
          },
          {
            key: 'status',
            header: 'Trạng thái',
            cell: (expense) => <StatusBadge status={expense.status} />,
          },
        ]}
        data={expenses}
        getRowKey={(expense) => expense.id}
      />
    </PageSection>
  );
}
