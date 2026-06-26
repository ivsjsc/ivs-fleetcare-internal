import { StatusBadge } from '@fleetcare/ui';
import { FleetVehicle } from '@/lib/fleet-repository';
import { VehicleMarker } from './vehicle-marker';

type VehicleMapProps = {
  vehicles: FleetVehicle[];
  selectedVehicleId?: string;
  isLoading?: boolean;
  getVehicleHref: (vehicleId: string) => string;
};

export function VehicleMap({
  vehicles,
  selectedVehicleId,
  isLoading = false,
  getVehicleHref,
}: VehicleMapProps) {
  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 md:min-h-[640px]">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#dbe4ee_1px,transparent_1px),linear-gradient(#dbe4ee_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(59,130,246,0.16),transparent_24%),radial-gradient(circle_at_68%_62%,rgba(16,185,129,0.14),transparent_26%)]" />
      <div className="absolute left-[8%] right-[12%] top-[38%] h-3 -rotate-6 rounded-full bg-slate-300/80" />
      <div className="absolute bottom-[18%] left-[18%] right-[8%] h-3 rotate-12 rounded-full bg-slate-300/80" />
      <div className="absolute bottom-[12%] top-[16%] left-[45%] w-3 rotate-3 rounded-full bg-slate-300/80" />
      <div className="absolute inset-6 rounded-xl border border-white/80 bg-white/25" />

      <div className="absolute left-5 top-5 rounded-md border border-slate-200 bg-white/95 px-3 py-2 shadow-sm">
        <p className="text-xs font-semibold uppercase text-slate-500">
          Khu vực vận hành
        </p>
        <p className="text-sm font-semibold text-slate-950">
          TP.HCM · Bình Dương · Đồng Nai
        </p>
      </div>

      <div className="absolute right-5 top-5 flex gap-2 rounded-md border border-slate-200 bg-white/95 px-3 py-2 shadow-sm">
        <StatusBadge status="ONLINE" />
        <span className="text-xs font-medium text-slate-500">
          Bản đồ mock
        </span>
      </div>

      {isLoading ? <MapLoadingState /> : null}

      {!isLoading && vehicles.length === 0 ? <MapEmptyState /> : null}

      {!isLoading
        ? vehicles.map((vehicle) => (
            <VehicleMarker
              key={vehicle.id}
              href={getVehicleHref(vehicle.id)}
              vehicle={vehicle}
              selected={vehicle.id === selectedVehicleId}
            />
          ))
        : null}
    </div>
  );
}

function MapLoadingState() {
  return (
    <div className="absolute inset-x-6 bottom-6 rounded-lg border border-slate-200 bg-white/95 p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-950">Đang tải bản đồ mock</p>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full w-1/3 rounded-full bg-navy-600" />
      </div>
    </div>
  );
}

function MapEmptyState() {
  return (
    <div className="absolute inset-x-6 bottom-6 rounded-lg border border-slate-200 bg-white/95 p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-950">
        Không có xe phù hợp bộ lọc
      </p>
      <p className="mt-1 text-sm text-slate-500">
        Đặt lại bộ lọc hoặc chọn ít điều kiện hơn để xem xe trên bản đồ mock.
      </p>
    </div>
  );
}
