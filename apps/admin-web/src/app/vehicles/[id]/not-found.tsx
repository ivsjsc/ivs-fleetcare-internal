import Link from 'next/link';
import { Card } from '@fleetcare/ui';

export default function VehicleNotFound() {
  return (
    <Card className="border border-slate-200 p-6">
      <p className="text-sm font-medium text-slate-500">Không tìm thấy xe</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">
        Hồ sơ xe không tồn tại trong dữ liệu mock
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-500">
        Mã xe trong đường dẫn không khớp với danh sách xe mock hiện tại. Chưa có
        kết nối API thật để tra cứu thêm.
      </p>
      <Link
        href="/vehicles"
        className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-navy-600 px-4 text-sm font-medium text-white transition hover:bg-navy-700"
      >
        Quay lại danh sách xe
      </Link>
    </Card>
  );
}
