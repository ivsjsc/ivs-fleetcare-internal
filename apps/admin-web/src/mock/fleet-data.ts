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

export type DashboardMetric = {
  label: string;
  value: string;
  change: string;
  tone: 'good' | 'warning' | 'danger' | 'info';
  description: string;
  recentExpenses: ExpenseRecord[];
};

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

export const vehicles: VehicleRecord[] = [
  {
    id: 'veh-001',
    code: 'V001',
    markerLabel: 'V001',
    plateNumber: '60C-12345',
    type: 'Xe tải 8T',
    driverName: 'Nguyễn Văn An',
    driverPhone: '0901 234 567',
    status: VehicleStatus.IN_TRIP,
    gpsSource: GpsSourceType.VEHICLE_GPS_DEVICE,
    signalStatus: SignalStatus.ONLINE,
    speedKmh: 48,
    location: 'QL1A, Đồng Nai',
    latitude: 10.9456,
    longitude: 106.9231,
    mapX: 58,
    mapY: 42,
    currentOrderCode: 'PX-2606-001',
    pickupLocation: 'Kho Sóng Thần',
    dropoffLocation: 'Công trình Long Thành',
    lastUpdatedAt: '2026-06-26T08:40:00+07:00',
  },
  {
    id: 'veh-002',
    code: 'V002',
    markerLabel: '60C45',
    plateNumber: '51D-67890',
    type: 'Xe van',
    driverName: 'Trần Quốc Bình',
    driverPhone: '0908 777 456',
    status: VehicleStatus.LOADING,
    gpsSource: GpsSourceType.DRIVER_PHONE,
    signalStatus: SignalStatus.DELAYED,
    speedKmh: 0,
    location: 'Kho Sóng Thần',
    latitude: 10.8872,
    longitude: 106.7431,
    mapX: 34,
    mapY: 55,
    currentOrderCode: 'PX-2606-002',
    pickupLocation: 'Nhà máy An Phú',
    dropoffLocation: 'Kho Sóng Thần',
    lastUpdatedAt: '2026-06-26T08:22:00+07:00',
  },
  {
    id: 'veh-003',
    code: 'V003',
    markerLabel: '12345',
    plateNumber: '50H-88991',
    type: 'Container',
    driverName: 'Lê Minh Cường',
    driverPhone: '0912 345 888',
    status: VehicleStatus.AVAILABLE,
    gpsSource: GpsSourceType.VEHICLE_GPS_DEVICE,
    signalStatus: SignalStatus.ONLINE,
    speedKmh: 0,
    location: 'Bãi xe Quận 12',
    latitude: 10.8438,
    longitude: 106.6456,
    mapX: 23,
    mapY: 37,
    currentOrderCode: 'PX-2606-003',
    pickupLocation: 'Bãi xe Quận 12',
    dropoffLocation: 'Cảng Cát Lái',
    lastUpdatedAt: '2026-06-26T08:44:00+07:00',
  },
  {
    id: 'veh-004',
    code: 'V004',
    markerLabel: 'V004',
    plateNumber: '61C-24680',
    type: 'Xe ben',
    driverName: 'Phạm Hoàng Dũng',
    driverPhone: '0933 222 111',
    status: VehicleStatus.MAINTENANCE,
    gpsSource: GpsSourceType.DRIVER_PHONE,
    signalStatus: SignalStatus.NO_DATA,
    speedKmh: 0,
    location: 'Xưởng bảo trì Bình Dương',
    latitude: 10.9801,
    longitude: 106.6954,
    mapX: 47,
    mapY: 27,
    pickupLocation: 'Xưởng bảo trì Bình Dương',
    dropoffLocation: 'Chưa phân công',
    lastUpdatedAt: '2026-06-25T17:05:00+07:00',
  },
  {
    id: 'veh-005',
    code: 'V005',
    markerLabel: '44556',
    plateNumber: '60C-44556',
    type: 'Xe tải lạnh',
    driverName: 'Đỗ Thanh Hải',
    driverPhone: '0906 880 990',
    status: VehicleStatus.LOST_SIGNAL,
    gpsSource: GpsSourceType.VEHICLE_GPS_DEVICE,
    signalStatus: SignalStatus.LOST_SIGNAL,
    speedKmh: 0,
    location: 'Khu vực Long Thành',
    latitude: 10.7788,
    longitude: 107.0065,
    mapX: 74,
    mapY: 66,
    currentOrderCode: 'PX-2506-012',
    pickupLocation: 'Kho Sóng Thần',
    dropoffLocation: 'Nhà máy An Phú',
    lastUpdatedAt: '2026-06-26T07:48:00+07:00',
  },
];

export const drivers: DriverRecord[] = [
  {
    id: 'drv-001',
    name: 'Nguyễn Văn An',
    phone: '0901 234 567',
    licenseNumber: 'FC-C-10291',
    assignedVehicle: 'V001',
    status: DriverStatus.ACTIVE,
    activeOrderCode: 'PX-2606-001',
  },
  {
    id: 'drv-002',
    name: 'Trần Quốc Bình',
    phone: '0908 777 456',
    licenseNumber: 'FC-D-77412',
    assignedVehicle: 'V002',
    status: DriverStatus.ACTIVE,
    activeOrderCode: 'PX-2606-002',
  },
  {
    id: 'drv-003',
    name: 'Lê Minh Cường',
    phone: '0912 345 888',
    licenseNumber: 'FC-E-33882',
    assignedVehicle: 'V003',
    status: DriverStatus.ACTIVE,
  },
  {
    id: 'drv-004',
    name: 'Phạm Hoàng Dũng',
    phone: '0933 222 111',
    licenseNumber: 'FC-C-90812',
    assignedVehicle: 'V004',
    status: DriverStatus.INACTIVE,
  },
];

export const locations: LocationRecord[] = [
  {
    id: 'loc-001',
    name: 'Kho Sóng Thần',
    type: LocationType.WAREHOUSE,
    address: 'KCN Sóng Thần, Bình Dương',
    contactPerson: 'Mai Thị Lan',
    contactPhone: '0918 200 300',
  },
  {
    id: 'loc-002',
    name: 'Bãi xe Quận 12',
    type: LocationType.YARD,
    address: 'QL1A, Quận 12, TP.HCM',
    contactPerson: 'Ngô Thanh Sơn',
    contactPhone: '0902 100 500',
  },
  {
    id: 'loc-003',
    name: 'Công trình Long Thành',
    type: LocationType.CONSTRUCTION_SITE,
    address: 'Long Thành, Đồng Nai',
    contactPerson: 'Võ Đức Tín',
    contactPhone: '0986 555 112',
  },
  {
    id: 'loc-004',
    name: 'Nhà máy An Phú',
    type: LocationType.FACTORY,
    address: 'KCN An Phú, Bình Dương',
    contactPerson: 'Đặng Hồng Nhung',
    contactPhone: '0916 440 220',
  },
];

export const dispatchOrders: DispatchOrderRecord[] = [
  {
    id: 'ord-001',
    code: 'PX-2606-001',
    route: 'Kho Sóng Thần - Công trình Long Thành',
    vehicle: 'V001',
    driver: 'Nguyễn Văn An',
    cargo: 'Vật tư xây dựng',
    scheduledAt: '2026-06-26T07:30:00+07:00',
    status: DispatchOrderStatus.IN_TRANSIT,
  },
  {
    id: 'ord-002',
    code: 'PX-2606-002',
    route: 'Nhà máy An Phú - Kho Sóng Thần',
    vehicle: 'V002',
    driver: 'Trần Quốc Bình',
    cargo: 'Linh kiện đóng gói',
    scheduledAt: '2026-06-26T09:00:00+07:00',
    status: DispatchOrderStatus.ARRIVED_PICKUP,
  },
  {
    id: 'ord-003',
    code: 'PX-2606-003',
    route: 'Bãi xe Quận 12 - Cảng Cát Lái',
    vehicle: 'V003',
    driver: 'Lê Minh Cường',
    cargo: 'Container rỗng',
    scheduledAt: '2026-06-26T13:30:00+07:00',
    status: DispatchOrderStatus.ASSIGNED,
  },
  {
    id: 'ord-004',
    code: 'PX-2506-012',
    route: 'Kho Sóng Thần - Nhà máy An Phú',
    vehicle: 'V005',
    driver: 'Đỗ Thanh Hải',
    cargo: 'Hàng lạnh',
    scheduledAt: '2026-06-25T15:00:00+07:00',
    status: DispatchOrderStatus.COMPLETED,
  },
];

export const expenses: ExpenseRecord[] = [
  {
    id: 'exp-001',
    code: 'CP-2606-001',
    type: ExpenseType.FUEL,
    typeLabel: 'Nhiên liệu',
    vehicleCode: 'V001',
    driverName: 'Nguyễn Văn An',
    amount: 1850000,
    date: '2026-06-26',
    status: ExpenseStatus.PENDING,
  },
  {
    id: 'exp-002',
    code: 'CP-2606-002',
    type: ExpenseType.TOLL_FEE,
    typeLabel: 'Phí cầu đường',
    vehicleCode: 'V002',
    driverName: 'Trần Quốc Bình',
    amount: 320000,
    date: '2026-06-26',
    status: ExpenseStatus.APPROVED,
  },
  {
    id: 'exp-003',
    code: 'CP-2506-011',
    type: ExpenseType.REPAIR,
    typeLabel: 'Sửa chữa',
    vehicleCode: 'V004',
    driverName: 'Phạm Hoàng Dũng',
    amount: 4200000,
    date: '2026-06-25',
    status: ExpenseStatus.APPROVED,
  },
  {
    id: 'exp-004',
    code: 'CP-2406-008',
    type: ExpenseType.DRIVER_ALLOWANCE,
    typeLabel: 'Phụ cấp tài xế',
    vehicleCode: 'V005',
    driverName: 'Đỗ Thanh Hải',
    amount: 450000,
    date: '2026-06-24',
    status: ExpenseStatus.REJECTED,
  },
];

export const maintenanceAlerts: MaintenanceAlert[] = [
  {
    id: 'mnt-001',
    vehicleCode: 'V004',
    title: 'Thay dầu và kiểm tra phanh',
    type: MaintenanceType.ROUTINE,
    dueAt: '2026-06-27T09:00:00+07:00',
    costEstimate: 2600000,
    status: MaintenanceStatus.IN_PROGRESS,
  },
  {
    id: 'mnt-002',
    vehicleCode: 'V005',
    title: 'Kiểm tra thiết bị GPS mất tín hiệu',
    type: MaintenanceType.INSPECTION,
    dueAt: '2026-06-26T14:30:00+07:00',
    costEstimate: 800000,
    status: MaintenanceStatus.SCHEDULED,
  },
  {
    id: 'mnt-003',
    vehicleCode: 'V001',
    title: 'Gia hạn đăng kiểm',
    type: MaintenanceType.INSPECTION,
    dueAt: '2026-07-02T08:00:00+07:00',
    costEstimate: 1200000,
    status: MaintenanceStatus.SCHEDULED,
  },
];

export const dashboardMetrics: DashboardMetric[] = [
  {
    label: 'Xe đang hoạt động',
    value: '18 / 24',
    change: '+3',
    tone: 'good',
    description: 'Xe có lịch chạy hoặc sẵn sàng nhận chuyến.',
    recentExpenses: expenses.slice(0, 3),
  },
  {
    label: 'Phiếu đang chạy',
    value: '7',
    change: '2 trễ',
    tone: 'warning',
    description: 'Phiếu điều xe chưa hoàn tất trong ngày.',
    recentExpenses: expenses.slice(0, 3),
  },
  {
    label: 'Chi phí tháng',
    value: '128,4tr',
    change: '+8%',
    tone: 'info',
    description: 'Tổng chi phí vận hành từ dữ liệu mock.',
    recentExpenses: expenses.slice(0, 3),
  },
  {
    label: 'Cảnh báo bảo trì',
    value: '3',
    change: '1 gấp',
    tone: 'danger',
    description: 'Xe cần xử lý trước khi tiếp tục khai thác.',
    recentExpenses: expenses.slice(0, 3),
  },
];
