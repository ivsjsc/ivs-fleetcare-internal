import {
  GpsSourceType,
  SignalStatus,
  VehicleStatus,
} from '@fleetcare/types';
import {
  dispatchOrders,
  drivers,
  expenses,
  maintenanceAlerts,
  VehicleRecord,
  vehicles,
} from '@/mock/fleet-data';
import {
  emptyVehicleFilters,
  filterVehicles,
  getMapSummary,
  getVehicleById,
  getVehicleFilterOptions,
  hasActiveVehicleFilters,
  pickSelectedVehicle,
  VehicleFilterState,
} from './fleet-selectors';

export type FleetVehicle = VehicleRecord;
export type FleetSearchParams = Record<string, string | string[] | undefined>;

export type FleetVehicleDetail = {
  vehicle: VehicleRecord;
  driver: (typeof drivers)[number] | undefined;
  currentOrder: (typeof dispatchOrders)[number] | undefined;
  expenses: typeof expenses;
  maintenanceAlerts: typeof maintenanceAlerts;
};

export function getFleetMapViewModel(searchParams?: FleetSearchParams) {
  const filters = parseVehicleFilters(searchParams);
  const filteredVehicles = filterVehicles(vehicles, filters);
  const selectedVehicle = pickSelectedVehicle(
    filteredVehicles,
    getSingleSearchParam(searchParams?.vehicle),
  );

  return {
    vehicles: filteredVehicles,
    selectedVehicle,
    filters,
    filterOptions: getVehicleFilterOptions(vehicles),
    hasActiveFilters: hasActiveVehicleFilters(filters),
    summary: getMapSummary(filteredVehicles),
    isLoading: false,
  };
}

export function getFleetVehicleListViewModel() {
  return {
    vehicles,
    isLoading: false,
  };
}

export function getFleetVehicleDetail(
  vehicleId: string,
): FleetVehicleDetail | undefined {
  const vehicle = getVehicleById(vehicles, vehicleId);

  if (!vehicle) {
    return undefined;
  }

  return {
    vehicle,
    driver: drivers.find((driver) => driver.assignedVehicle === vehicle.code),
    currentOrder: vehicle.currentOrderCode
      ? dispatchOrders.find((order) => order.code === vehicle.currentOrderCode)
      : undefined,
    expenses: expenses.filter((expense) => expense.vehicleCode === vehicle.code),
    maintenanceAlerts: maintenanceAlerts.filter(
      (alert) => alert.vehicleCode === vehicle.code,
    ),
  };
}

export function getFleetVehicleStaticParams() {
  return vehicles.map((vehicle) => ({
    id: vehicle.id,
  }));
}

export function createMapVehicleHref(
  vehicleId: string,
  filters: VehicleFilterState,
): string {
  const params = createVehicleFilterSearchParams(filters);
  params.set('vehicle', vehicleId);

  return `/map?${params.toString()}`;
}

function parseVehicleFilters(
  searchParams?: FleetSearchParams,
): VehicleFilterState {
  if (!searchParams) {
    return emptyVehicleFilters;
  }

  return {
    statuses: readEnumArray(searchParams.status, Object.values(VehicleStatus)),
    types: readStringArray(searchParams.type),
    drivers: readStringArray(searchParams.driver),
    gpsSources: readEnumArray(searchParams.gpsSource, Object.values(GpsSourceType)),
    signalStatuses: readEnumArray(
      searchParams.signalStatus,
      Object.values(SignalStatus),
    ),
  };
}

function createVehicleFilterSearchParams(
  filters: VehicleFilterState,
): URLSearchParams {
  const params = new URLSearchParams();

  appendValues(params, 'status', filters.statuses);
  appendValues(params, 'type', filters.types);
  appendValues(params, 'driver', filters.drivers);
  appendValues(params, 'gpsSource', filters.gpsSources);
  appendValues(params, 'signalStatus', filters.signalStatuses);

  return params;
}

function appendValues(
  params: URLSearchParams,
  key: string,
  values: readonly string[],
) {
  values.forEach((value) => params.append(key, value));
}

function readEnumArray<T extends string>(
  value: string | string[] | undefined,
  allowedValues: readonly T[],
): T[] {
  const allowedValueSet = new Set<string>(allowedValues);

  return readStringArray(value).filter((item): item is T =>
    allowedValueSet.has(item),
  );
}

function readStringArray(value: string | string[] | undefined): string[] {
  const values = Array.isArray(value) ? value : value ? [value] : [];
  return values.filter((item) => item.trim().length > 0);
}

function getSingleSearchParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
