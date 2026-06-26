import Link from 'next/link';
import { VehicleStatus } from '@fleetcare/types';
import { FleetVehicle } from '@/lib/fleet-repository';

const markerStateStyles: Record<VehicleStatus, string> = {
  [VehicleStatus.AVAILABLE]: 'border-green-600 bg-green-600 text-white',
  [VehicleStatus.IN_TRIP]: 'border-blue-600 bg-blue-600 text-white',
  [VehicleStatus.LOADING]: 'border-yellow-500 bg-yellow-400 text-slate-950',
  [VehicleStatus.MAINTENANCE]: 'border-red-600 bg-red-600 text-white',
  [VehicleStatus.LOST_SIGNAL]: 'border-slate-700 bg-slate-800 text-white',
};

type VehicleMarkerProps = {
  vehicle: FleetVehicle;
  selected: boolean;
  href: string;
};

export function VehicleMarker({ vehicle, selected, href }: VehicleMarkerProps) {
  return (
    <Link
      href={href}
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{ left: `${vehicle.mapX}%`, top: `${vehicle.mapY}%` }}
      aria-label={`Chọn xe ${vehicle.code}`}
    >
      <span
        className={[
          'relative flex min-w-14 items-center justify-center rounded-md border px-2.5 py-1.5 text-xs font-bold shadow-md transition hover:scale-105',
          markerStateStyles[vehicle.status],
          selected ? 'ring-4 ring-navy-200' : '',
        ].join(' ')}
      >
        {vehicle.markerLabel}
        <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-inherit bg-inherit" />
      </span>
    </Link>
  );
}
