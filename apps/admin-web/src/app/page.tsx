import { UserRole, VehicleStatus } from '@fleetcare/types';
import { Button } from '@fleetcare/ui';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-navy-900">
        FleetCare Internal - Admin Web
      </h1>
      <p className="mt-4 text-slate-600">
        Internal fleet operations management system
      </p>
      <div className="mt-8">
        <Button>Test Button</Button>
      </div>
    </main>
  );
}
