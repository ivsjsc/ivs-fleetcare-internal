'use client';

import { useEffect, useMemo } from 'react';
import L from 'leaflet';
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet';
import { StatusBadge } from '@fleetcare/ui';
import { FleetVehicle } from '@/lib/fleet-repository';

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
  const center = useMemo(() => getMapCenter(vehicles), [vehicles]);
  const bounds = useMemo(() => getMapBounds(vehicles), [vehicles]);

  if (isLoading) {
    return (
      <div className="flex min-h-[440px] items-center justify-center rounded-lg border border-slate-200 bg-white md:min-h-[640px]">
        <p className="text-sm font-semibold text-slate-600">Đang tải bản đồ thật</p>
      </div>
    );
  }

  if (vehicles.length === 0) {
    return (
      <div className="flex min-h-[440px] items-center justify-center rounded-lg border border-slate-200 bg-white md:min-h-[640px]">
        <p className="text-sm font-semibold text-slate-600">
          Không có xe phù hợp bộ lọc
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 md:min-h-[640px]">
      <MapContainer
        center={center}
        zoom={11}
        className="h-[440px] w-full md:h-[640px]"
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds bounds={bounds} />
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[vehicle.latitude, vehicle.longitude]}
            icon={createVehicleIcon(vehicle, vehicle.id === selectedVehicleId)}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-semibold text-slate-950">{vehicle.code}</p>
                <p className="text-sm text-slate-600">{vehicle.plateNumber}</p>
                <StatusBadge status={vehicle.status} />
                <a
                  href={getVehicleHref(vehicle.id)}
                  className="mt-2 inline-block text-sm font-medium text-navy-700"
                >
                  Xem chi tiết
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="pointer-events-none absolute left-4 top-4 rounded-md border border-slate-200 bg-white/95 px-3 py-2 shadow-sm">
        <p className="text-xs font-semibold uppercase text-slate-500">
          Bản đồ thật
        </p>
        <p className="text-sm font-semibold text-slate-950">
          OpenStreetMap live tiles
        </p>
      </div>
    </div>
  );
}

function FitBounds({ bounds }: { bounds: L.LatLngBoundsExpression }) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(bounds, { padding: [32, 32] });
  }, [bounds, map]);

  return null;
}

function createVehicleIcon(vehicle: FleetVehicle, selected: boolean) {
  const color =
    vehicle.status === 'IN_TRIP'
      ? '#2563eb'
      : vehicle.status === 'MAINTENANCE'
        ? '#dc2626'
        : vehicle.status === 'LOADING'
          ? '#f59e0b'
          : vehicle.status === 'LOST_SIGNAL'
            ? '#334155'
            : '#16a34a';

  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: 34px;
        height: 34px;
        border-radius: 9999px;
        background: ${color};
        border: 3px solid white;
        box-shadow: 0 8px 18px rgba(15, 23, 42, 0.22);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 10px;
        font-weight: 700;
        transform: ${selected ? 'scale(1.15)' : 'scale(1)'};
      ">
        ${vehicle.markerLabel}
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
}

function getMapCenter(vehicles: FleetVehicle[]): [number, number] {
  if (!vehicles.length) {
    return [10.8231, 106.6297];
  }

  const latitude =
    vehicles.reduce((sum, vehicle) => sum + vehicle.latitude, 0) / vehicles.length;
  const longitude =
    vehicles.reduce((sum, vehicle) => sum + vehicle.longitude, 0) /
    vehicles.length;

  return [latitude, longitude];
}

function getMapBounds(vehicles: FleetVehicle[]): L.LatLngBoundsExpression {
  if (!vehicles.length) {
    return [
      [10.8231, 106.6297],
      [10.8231, 106.6297],
    ];
  }

  const lats = vehicles.map((vehicle) => vehicle.latitude);
  const lngs = vehicles.map((vehicle) => vehicle.longitude);

  return [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)],
  ];
}
