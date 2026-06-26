import { Card } from '@fleetcare/ui';
import { MetricCard } from '@/components/metric-card';
import { PageSection } from '@/components/page-section';
import { dashboardMetrics } from '@/mock/dashboard-metrics';

const reportCards = [
  'Phiếu điều xe theo ngày/tháng',
  'Hiệu suất sử dụng xe',
  'Hoạt động tài xế',
  'Chi phí theo xe',
  'Chi phí theo chuyến',
  'Chi phí bảo trì',
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <PageSection
        title="Báo cáo vận hành"
        description="Tổng quan các nhóm báo cáo MVP, chưa có truy vấn dữ liệu thật."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reportCards.map((report) => (
            <Card key={report} className="border border-slate-200 p-4">
              <p className="font-semibold text-slate-950">{report}</p>
              <p className="mt-2 text-sm text-slate-500">
                Placeholder dữ liệu mock cho giai đoạn giao diện shell.
              </p>
            </Card>
          ))}
        </div>
      </PageSection>
    </div>
  );
}
