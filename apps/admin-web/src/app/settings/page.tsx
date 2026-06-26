import { Card } from '@fleetcare/ui';
import { PageSection } from '@/components/page-section';
import { currentOrganization } from '@/lib/navigation';

export default function SettingsPage() {
  return (
    <PageSection
      title="Cài đặt"
      description="Thiết lập tổ chức và vận hành sẽ được kết nối ở các phase sau."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border border-slate-200 p-4">
          <p className="text-sm font-medium text-slate-500">Tổ chức</p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {currentOrganization.name}
          </p>
          <p className="mt-1 text-sm text-slate-500">{currentOrganization.plan}</p>
        </Card>
        <Card className="border border-slate-200 p-4">
          <p className="text-sm font-medium text-slate-500">
            Trạng thái tích hợp
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            Chưa kết nối API thật
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Dữ liệu hiện tại là mock phục vụ dựng shell quản trị.
          </p>
        </Card>
      </div>
    </PageSection>
  );
}
