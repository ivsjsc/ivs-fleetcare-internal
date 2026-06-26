import { UserRole, VehicleStatus } from '@fleetcare/types';
import { Button } from '@fleetcare/ui';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-navy-900 text-center">
        FleetCare Driver
      </h1>
      <p className="mt-4 text-slate-600 text-center">
        Ứng dụng cho tài xế
      </p>
      <div className="mt-8">
        <Button>Test Button</Button>
      </div>
    </main>
  );
}
