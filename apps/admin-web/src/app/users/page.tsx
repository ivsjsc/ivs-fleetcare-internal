import { Badge, Card } from '@fleetcare/ui';
import { PageSection } from '@/components/page-section';
import { roleLabels } from '@/lib/labels';
import { currentUser, navigationItems } from '@/lib/navigation';

export default function UsersPage() {
  return (
    <PageSection
      title="Người dùng & phân quyền"
      description="Nền tảng hiển thị vai trò, chưa triển khai xác thực hoặc quản trị người dùng."
    >
      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="border border-slate-200 p-4">
          <p className="text-sm font-medium text-slate-500">Người dùng hiện tại</p>
          <p className="mt-2 text-lg font-semibold text-slate-950">
            {currentUser.name}
          </p>
          <div className="mt-3">
            <Badge variant="info">{roleLabels[currentUser.role]}</Badge>
          </div>
        </Card>
        <div className="rounded-md border border-slate-200">
          {navigationItems.map((item) => (
            <div
              key={item.href}
              className="flex flex-col gap-2 border-b border-slate-100 p-4 last:border-b-0 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-950">{item.label}</p>
                <p className="text-sm text-slate-500">{item.href}</p>
              </div>
              <p className="text-sm text-slate-600">
                {item.roles.map((role) => roleLabels[role]).join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
