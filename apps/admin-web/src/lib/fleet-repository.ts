import {
  DispatchOrderStatus,
  DriverStatus,
  ExpenseStatus,
  ExpenseType,
  GpsSourceType,
  LocationType,
  MaintenanceStatus,
  MaintenanceType,
  SignalStatus,
  VehicleStatus,
} from '@fleetcare/types';
import { expenseTypeLabels, gpsSourceLabels } from './labels';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ||
  'http://localhost:3001';

export type VehicleRecord = {
  id: string;
  code: string;
  markerLabel: string;
  plateNumber: string;
  type: string;
  driverName: string;
  driverPhone: string;
  status: VehicleStatus;
  gpsSource: GpsSourceType;
  signalStatus: SignalStatus;
  speedKmh: number;
  location: string;
  latitude: number;
  longitude: number;
  mapX: number;
  mapY: number;
  currentOrderCode?: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  lastUpdatedAt: string;
};

export type FleetVehicle = VehicleRecord;

export type DriverRecord = {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  assignedVehicle: string;
  status: DriverStatus;
  activeOrderCode?: string;
};

export type LocationRecord = {
  id: string;
  name: string;
  type: LocationType;
  address: string;
  contactPerson: string;
  contactPhone: string;
};

export type DispatchOrderRecord = {
  id: string;
  code: string;
  route: string;
  vehicle: string;
  driver: string;
  cargo: string;
  scheduledAt: string;
  status: DispatchOrderStatus;
};

export type ExpenseRecord = {
  id: string;
  code: string;
  type: ExpenseType;
  typeLabel: string;
  vehicleCode: string;
  driverName: string;
  amount: number;
  date: string;
  status: ExpenseStatus;
};

export type MaintenanceAlert = {
  id: string;
  vehicleCode: string;
  title: string;
  type: MaintenanceType;
  dueAt: string;
  costEstimate: number;
  status: MaintenanceStatus;
};

export type DashboardMetric = {
  label: string;
  value: string;
  change: string;
  tone: 'good' | 'warning' | 'danger' | 'info';
  description: string;
  recentExpenses: ExpenseRecord[];
};

type BackendVehicle = any;
type BackendDriver = any;
type BackendLocation = any;
type BackendExpense = any;
type BackendMaintenance = any;
type BackendDispatchOrder = any;

type FleetSnapshot = {
  vehicles: BackendVehicle[];
  drivers: BackendDriver[];
  locations: BackendLocation[];
  dispatchOrders: BackendDispatchOrder[];
  expenses: BackendExpense[];
  maintenance: BackendMaintenance[];
};

export type FleetSearchParams = Record<string, string | string[] | undefined>;

export type FleetVehicleDetail = {
  vehicle: VehicleRecord;
  driver: DriverRecord | undefined;
  currentOrder: DispatchOrderRecord | undefined;
  expenses: ExpenseRecord[];
  maintenanceAlerts: MaintenanceAlert[];
};

export async function getFleetMapViewModel(searchParams?: FleetSearchParams) {
  const snapshot = await loadFleetSnapshot();
  const vehicles = snapshot.vehicles.map((vehicle, index) =>
    mapVehicle(vehicle, snapshot, index),
  );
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

export async function getFleetVehicleListViewModel() {
  const snapshot = await loadFleetSnapshot();
  const vehicles = snapshot.vehicles.map((vehicle, index) =>
    mapVehicle(vehicle, snapshot, index),
  );

  return {
    vehicles,
    isLoading: false,
  };
}

export async function getFleetDashboardViewModel() {
  const snapshot = await loadFleetSnapshot();
  const vehicles = snapshot.vehicles.map((vehicle, index) =>
    mapVehicle(vehicle, snapshot, index),
  );
  const activeOrders = snapshot.dispatchOrders
    .filter((order) =>
      [DispatchOrderStatus.ASSIGNED, DispatchOrderStatus.DRIVER_ACCEPTED, DispatchOrderStatus.LOADED, DispatchOrderStatus.IN_TRANSIT].includes(
        order.status,
      ),
    )
    .map((order) => mapDispatchOrder(order, snapshot));
  const maintenanceAlerts = snapshot.maintenance
    .map((record) => mapMaintenance(record, snapshot))
    .slice(0, 3);
  const recentExpenses = snapshot.expenses
    .map((expense) => mapExpense(expense, snapshot))
    .slice(0, 3);

  return {
    metrics: await getDashboardMetrics(),
    activeOrders,
    maintenanceAlerts,
    vehicles: vehicles.slice(0, 4),
    recentExpenses,
  };
}

export async function getFleetCollections(): Promise<{
  vehicles: VehicleRecord[];
  drivers: DriverRecord[];
  locations: LocationRecord[];
  dispatchOrders: DispatchOrderRecord[];
  expenses: ExpenseRecord[];
  maintenanceAlerts: MaintenanceAlert[];
}> {
  const snapshot = await loadFleetSnapshot();

  return {
    vehicles: snapshot.vehicles.map((vehicle, index) =>
      mapVehicle(vehicle, snapshot, index),
    ),
    drivers: snapshot.drivers
      .map((driver) => mapDriver(driver, driver.activeOrder))
      .filter((driver): driver is DriverRecord => Boolean(driver)),
    locations: snapshot.locations,
    dispatchOrders: snapshot.dispatchOrders.map((order) =>
      mapDispatchOrder(order, snapshot),
    ),
    expenses: snapshot.expenses.map((expense) => mapExpense(expense, snapshot)),
    maintenanceAlerts: snapshot.maintenance.map((record) =>
      mapMaintenance(record, snapshot),
    ),
  };
}

export async function getFleetVehicleDetail(
  vehicleId: string,
): Promise<FleetVehicleDetail | undefined> {
  const snapshot = await loadFleetSnapshot();
  const vehicleIndex = snapshot.vehicles.findIndex((item) => item.id === vehicleId);
  const backendVehicle = snapshot.vehicles[vehicleIndex];

  if (!backendVehicle) {
    return undefined;
  }

  const vehicle = mapVehicle(backendVehicle, snapshot, vehicleIndex);
  const currentOrder = backendVehicle.currentOrder
    ? mapDispatchOrder(backendVehicle.currentOrder, snapshot)
    : undefined;
  const driver = backendVehicle.currentOrder?.driver
    ? mapDriver(backendVehicle.currentOrder.driver, backendVehicle.currentOrder)
    : mapDriverFromVehicle(backendVehicle, snapshot);
  const expenses = snapshot.expenses
    .filter((expense) => expense.vehicle?.id === backendVehicle.id)
    .map((expense) => mapExpense(expense, snapshot));
  const maintenanceAlerts = snapshot.maintenance
    .filter((record) => record.vehicle?.id === backendVehicle.id)
    .map((record) => mapMaintenance(record, snapshot));

  return {
    vehicle,
    driver,
    currentOrder,
    expenses,
    maintenanceAlerts,
  };
}

export async function getFleetVehicleStaticParams() {
  const snapshot = await loadFleetSnapshot();
  return snapshot.vehicles.map((vehicle) => ({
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

export function getVehicleById(
  vehicles: readonly VehicleRecord[],
  id: string,
): VehicleRecord | undefined {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export type VehicleFilterState = {
  statuses: VehicleStatus[];
  types: string[];
  drivers: string[];
  gpsSources: GpsSourceType[];
  signalStatuses: SignalStatus[];
};

export type VehicleFilterOptions = VehicleFilterState;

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
) {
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

export async function getDashboardMetrics(): Promise<DashboardMetric[]> {
  const snapshot = await loadFleetSnapshot();
  const expenses = snapshot.expenses
    .map((expense) => mapExpense(expense, snapshot))
    .slice(0, 4);

  const activeVehicles = snapshot.vehicles.filter(
    (vehicle) => vehicle.status === VehicleStatus.IN_TRIP,
  ).length;
  const activeOrders = snapshot.dispatchOrders.filter((order) =>
    [DispatchOrderStatus.ASSIGNED, DispatchOrderStatus.DRIVER_ACCEPTED, DispatchOrderStatus.LOADED, DispatchOrderStatus.IN_TRANSIT].includes(
      order.status,
    ),
  ).length;
  const maintenanceCount = snapshot.maintenance.length;

  return [
    {
      label: 'Xe đang hoạt động',
      value: `${activeVehicles} / ${snapshot.vehicles.length}`,
      change: '+real data',
      tone: 'good',
      description: 'Số xe đang trong trạng thái chạy thực tế.',
      recentExpenses: expenses,
    },
    {
      label: 'Phiếu đang chạy',
      value: `${activeOrders}`,
      change: 'live',
      tone: 'warning',
      description: 'Phiếu điều xe đang vận hành.',
      recentExpenses: expenses,
    },
    {
      label: 'Chi phí gần đây',
      value: formatMoney(
        snapshot.expenses.reduce((sum, item) => sum + item.amount, 0),
      ),
      change: 'db',
      tone: 'info',
      description: 'Tổng chi phí lấy từ cơ sở dữ liệu.',
      recentExpenses: expenses,
    },
    {
      label: 'Cảnh báo bảo trì',
      value: `${maintenanceCount}`,
      change: 'live',
      tone: 'danger',
      description: 'Bản ghi bảo trì lấy từ cơ sở dữ liệu.',
      recentExpenses: expenses,
    },
  ];
}

function mapVehicle(
  vehicle: BackendVehicle,
  snapshot: FleetSnapshot,
  index: number,
): VehicleRecord {
  const currentOrder = vehicle.currentOrder ?? findCurrentOrderForVehicle(snapshot, vehicle.id);
  const driver = currentOrder?.driver ?? findDriverForVehicle(snapshot, vehicle.id);
  const latestLocation = vehicle.latestLocation;
  const code = `V${String(index + 1).padStart(3, '0')}`;

  return {
    id: vehicle.id,
    code,
    markerLabel: code,
    plateNumber: vehicle.plateNumber,
    type: vehicle.vehicleType,
    driverName: driver?.name ?? 'Chưa phân công',
    driverPhone: driver?.phone ?? 'Chưa có',
    status: vehicle.status,
    gpsSource: latestLocation?.sourceType ?? GpsSourceType.DRIVER_PHONE,
    signalStatus: vehicle.gpsDevice?.status ?? SignalStatus.NO_DATA,
    speedKmh: 0,
    location: latestLocation
      ? `${latestLocation.latitude.toFixed(4)}, ${latestLocation.longitude.toFixed(4)}`
      : 'Chưa có vị trí',
    latitude: latestLocation?.latitude ?? 0,
    longitude: latestLocation?.longitude ?? 0,
    mapX: calculateMapX(latestLocation?.longitude ?? 0),
    mapY: calculateMapY(latestLocation?.latitude ?? 0),
    currentOrderCode: currentOrder ? `PX-${currentOrder.id.slice(0, 6).toUpperCase()}` : undefined,
    pickupLocation: currentOrder?.pickupLocation?.name,
    dropoffLocation: currentOrder?.deliveryLocation?.name,
    lastUpdatedAt:
      latestLocation?.timestamp ?? vehicle.updatedAt ?? vehicle.createdAt,
  };
}

function mapDriverFromVehicle(
  vehicle: BackendVehicle,
  snapshot: FleetSnapshot,
): DriverRecord | undefined {
  const currentOrder = findCurrentOrderForVehicle(snapshot, vehicle.id);
  return currentOrder?.driver
    ? mapDriver(currentOrder.driver, currentOrder)
    : undefined;
}

function mapDriver(
  driver: BackendDriver,
  currentOrder?: BackendDispatchOrder,
): DriverRecord | undefined {
  if (!driver) {
    return undefined;
  }

  return {
    id: driver.id,
    name: driver.name,
    phone: driver.phone,
    licenseNumber: driver.licenseNumber ?? '',
    assignedVehicle: driver.vehicle
      ? `V${String(driver.vehicle.plateNumber).replace(/\D/g, '').slice(-3)}`
      : 'Chưa phân công',
    status: driver.status,
    activeOrderCode: currentOrder
      ? `PX-${currentOrder.id.slice(0, 6).toUpperCase()}`
      : undefined,
  };
}

function mapDispatchOrder(
  order: BackendDispatchOrder,
  snapshot: FleetSnapshot,
): DispatchOrderRecord {
  void snapshot;
  return {
    id: order.id,
    code: `PX-${order.id.slice(0, 6).toUpperCase()}`,
    route: `${order.pickupLocation?.name ?? 'Chưa có'} - ${
      order.deliveryLocation?.name ?? 'Chưa có'
    }`,
    vehicle: order.vehicle ? `V${order.vehicle.plateNumber.slice(-3)}` : 'Chưa có',
    driver: order.driver?.name ?? 'Chưa có',
    cargo: order.notes ?? 'Phiếu điều xe',
    scheduledAt: order.scheduledTime ?? new Date().toISOString(),
    status: order.status,
  };
}

function mapExpense(expense: BackendExpense, snapshot: FleetSnapshot): ExpenseRecord {
  const vehicleId = expense.vehicle?.id ?? null;
  const vehicleCode = expense.vehicle
    ? `V${String(snapshot.vehicles.findIndex((vehicle) => vehicle.id === vehicleId) + 1).padStart(3, '0')}`
    : 'Chưa có';

  return {
    id: expense.id,
    code: `CP-${expense.id.slice(0, 6).toUpperCase()}`,
    type: expense.type,
    typeLabel: expenseTypeLabels[expense.type as ExpenseType],
    vehicleCode,
    driverName: expense.driver?.name ?? 'Chưa có',
    amount: expense.amount,
    date: expense.date,
    status: expense.status,
  };
}

function mapMaintenance(
  record: BackendMaintenance,
  snapshot: FleetSnapshot,
): MaintenanceAlert {
  const vehicleId = record.vehicle?.id ?? null;
  const vehicleCode = record.vehicle
    ? `V${String(snapshot.vehicles.findIndex((vehicle) => vehicle.id === vehicleId) + 1).padStart(3, '0')}`
    : 'Chưa có';

  return {
    id: record.id,
    vehicleCode,
    title: record.description,
    type: record.type,
    dueAt: record.date,
    costEstimate: record.cost ?? 0,
    status: record.status,
  };
}

function findCurrentOrderForVehicle(
  snapshot: FleetSnapshot,
  vehicleId: string,
): BackendDispatchOrder | undefined {
  return snapshot.dispatchOrders.find(
    (order) =>
      order.vehicle?.id === vehicleId &&
      ![DispatchOrderStatus.COMPLETED, DispatchOrderStatus.CANCELLED].includes(
        order.status,
      ),
  );
}

function findDriverForVehicle(
  snapshot: FleetSnapshot,
  vehicleId: string,
): BackendDriver | undefined {
  const order = findCurrentOrderForVehicle(snapshot, vehicleId);
  return order?.driver ?? undefined;
}

async function loadFleetSnapshot(): Promise<FleetSnapshot> {
  const [vehicles, drivers, locations, dispatchOrders, expenses, maintenance] =
    await Promise.all([
      fetchJson<BackendVehicle[]>("/api/vehicles"),
      fetchJson<BackendDriver[]>("/api/drivers"),
      fetchJson<BackendLocation[]>("/api/locations"),
      fetchJson<BackendDispatchOrder[]>("/api/dispatch-orders"),
      fetchJson<BackendExpense[]>("/api/expenses"),
      fetchJson<BackendMaintenance[]>("/api/maintenance"),
    ]);

  return {
    vehicles,
    drivers,
    locations,
    dispatchOrders,
    expenses,
    maintenance,
  };
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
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

function calculateMapX(longitude: number): number {
  return Math.max(8, Math.min(92, ((longitude - 105) / 3) * 100));
}

function calculateMapY(latitude: number): number {
  return Math.max(8, Math.min(92, (1 - (latitude - 10) / 3) * 100));
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value);
}
