import {
  GpsSourceType,
  SignalStatus,
  VehicleStatus,
} from '@fleetcare/types';
import { VehicleRecord } from '@/mock/fleet-data';

export type VehicleFilterState = {
  statuses: VehicleStatus[];
  types: string[];
  drivers: string[];
  gpsSources: GpsSourceType[];
  signalStatuses: SignalStatus[];
};

export type VehicleFilterOptions = {
  statuses: VehicleStatus[];
  types: string[];
  drivers: string[];
  gpsSources: GpsSourceType[];
  signalStatuses: SignalStatus[];
};

export type FleetMapSummaryItem = {
  label: string;
  value: number;
};

export const emptyVehicleFilters: VehicleFilterState = {
  statuses: [],
  types: [],
  drivers: [],
  gpsSources: [],
  signalStatuses: [],
};

export function hasActiveVehicleFilters(filters: VehicleFilterState): boolean {
  return (
    filters.statuses.length > 0 ||
    filters.types.length > 0 ||
    filters.drivers.length > 0 ||
    filters.gpsSources.length > 0 ||
    filters.signalStatuses.length > 0
  );
}

export function getVehicleById(
  vehicles: readonly VehicleRecord[],
  id: string,
): VehicleRecord | undefined {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export function getVehicleByCode(
  vehicles: readonly VehicleRecord[],
  code: string,
): VehicleRecord | undefined {
  return vehicles.find((vehicle) => vehicle.code === code);
}

export function getVehicleFilterOptions(
  vehicles: readonly VehicleRecord[],
): VehicleFilterOptions {
  return {
    statuses: Object.values(VehicleStatus),
    types: uniqueSorted(vehicles.map((vehicle) => vehicle.type)),
    drivers: uniqueSorted(vehicles.map((vehicle) => vehicle.driverName)),
    gpsSources: Object.values(GpsSourceType),
    signalStatuses: Object.values(SignalStatus),
  };
}

export function filterVehicles(
  vehicles: readonly VehicleRecord[],
  filters: VehicleFilterState,
): VehicleRecord[] {
  return vehicles.filter((vehicle) => {
    return (
      matchesFilter(filters.statuses, vehicle.status) &&
      matchesFilter(filters.types, vehicle.type) &&
      matchesFilter(filters.drivers, vehicle.driverName) &&
      matchesFilter(filters.gpsSources, vehicle.gpsSource) &&
      matchesFilter(filters.signalStatuses, vehicle.signalStatus)
    );
  });
}

export function pickSelectedVehicle(
  vehicles: readonly VehicleRecord[],
  requestedVehicleId?: string,
): VehicleRecord | undefined {
  if (requestedVehicleId) {
    const requestedVehicle = getVehicleById(vehicles, requestedVehicleId);

    if (requestedVehicle) {
      return requestedVehicle;
    }
  }

  return vehicles[0];
}

export function getMapSummary(
  vehicles: readonly VehicleRecord[],
): FleetMapSummaryItem[] {
  return [
    { label: 'Tổng xe', value: vehicles.length },
    {
      label: 'Đang chạy',
      value: vehicles.filter((vehicle) => vehicle.status === VehicleStatus.IN_TRIP)
        .length,
    },
    {
      label: 'Sẵn sàng',
      value: vehicles.filter(
        (vehicle) => vehicle.status === VehicleStatus.AVAILABLE,
      ).length,
    },
    {
      label: 'Bảo trì',
      value: vehicles.filter(
        (vehicle) => vehicle.status === VehicleStatus.MAINTENANCE,
      ).length,
    },
    {
      label: 'Mất tín hiệu',
      value: vehicles.filter(
        (vehicle) =>
          vehicle.status === VehicleStatus.LOST_SIGNAL ||
          vehicle.signalStatus === SignalStatus.LOST_SIGNAL,
      ).length,
    },
  ];
}

function matchesFilter<T extends string>(
  selectedValues: readonly T[],
  candidate: T,
): boolean {
  return selectedValues.length === 0 || selectedValues.includes(candidate);
}

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values)).sort((first, second) =>
    first.localeCompare(second, 'vi'),
  );
}
