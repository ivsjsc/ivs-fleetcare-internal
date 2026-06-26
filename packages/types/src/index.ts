// User Roles
export enum UserRole {
  OWNER = 'OWNER',
  OPERATIONS_MANAGER = 'OPERATIONS_MANAGER',
  YARD_WAREHOUSE_MANAGER = 'YARD_WAREHOUSE_MANAGER',
  DRIVER = 'DRIVER',
  DATA_ENTRY = 'DATA_ENTRY',
  EXPENSE_STAFF = 'EXPENSE_STAFF',
  MAINTENANCE_STAFF = 'MAINTENANCE_STAFF',
}

// Plan Types
export enum PlanType {
  BASIC = 'BASIC',
  PRO = 'PRO',
}

// Vehicle Status
export enum VehicleStatus {
  AVAILABLE = 'AVAILABLE',
  IN_TRIP = 'IN_TRIP',
  LOADING = 'LOADING',
  MAINTENANCE = 'MAINTENANCE',
  LOST_SIGNAL = 'LOST_SIGNAL',
}

// Driver Status
export enum DriverStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

// Dispatch Item Status
export enum DispatchOrderStatus {
  DRAFT = 'DRAFT',
  ASSIGNED = 'ASSIGNED',
  DRIVER_ACCEPTED = 'DRIVER_ACCEPTED',
  ARRIVED_PICKUP = 'ARRIVED_PICKUP',
  LOADED = 'LOADED',
  IN_TRANSIT = 'IN_TRANSIT',
  ARRIVED_DROPOFF = 'ARRIVED_DROPOFF',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

// Location Type
export enum LocationType {
  YARD = 'YARD',
  WAREHOUSE = 'WAREHOUSE',
  CONSTRUCTION_SITE = 'CONSTRUCTION_SITE',
  PICKUP_POINT = 'PICKUP_POINT',
  DROPOFF_POINT = 'DROPOFF_POINT',
  FARM = 'FARM',
  FACTORY = 'FACTORY',
  OTHER = 'OTHER',
}

// GPS Source Type
export enum GpsSourceType {
  DRIVER_PHONE = 'DRIVER_PHONE',
  VEHICLE_GPS_DEVICE = 'VEHICLE_GPS_DEVICE',
}

// Signal Status
export enum SignalStatus {
  ONLINE = 'ONLINE',
  DELAYED = 'DELAYED',
  LOST_SIGNAL = 'LOST_SIGNAL',
  NO_DATA = 'NO_DATA',
}

// Expense Type
export enum ExpenseType {
  FUEL = 'FUEL',
  TOLL_FEE = 'TOLL_FEE',
  LOADING_UNLOADING = 'LOADING_UNLOADING',
  PARKING = 'PARKING',
  DRIVER_ALLOWANCE = 'DRIVER_ALLOWANCE',
  REPAIR = 'REPAIR',
  MAINTENANCE = 'MAINTENANCE',
  OTHER = 'OTHER',
}

// Expense Period
export enum ExpensePeriod {
  PER_TRIP = 'PER_TRIP',
  PER_DAY = 'PER_DAY',
  PER_WEEK = 'PER_WEEK',
  PER_MONTH = 'PER_MONTH',
  ONE_TIME = 'ONE_TIME',
}

// Maintenance Type
export enum MaintenanceType {
  ROUTINE = 'ROUTINE',
  REPAIR = 'REPAIR',
  INSPECTION = 'INSPECTION',
}

// Maintenance Status
export enum MaintenanceStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

// Expense Status
export enum ExpenseStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

// Dispatch Order Event Type
export enum DispatchOrderEventType {
  ASSIGNED = 'ASSIGNED',
  DRIVER_ACCEPTED = 'DRIVER_ACCEPTED',
  ARRIVED_PICKUP = 'ARRIVED_PICKUP',
  LOADED = 'LOADED',
  IN_TRANSIT = 'IN_TRANSIT',
  ARRIVED_DROPOFF = 'ARRIVED_DROPOFF',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

// RBAC functions
export * from './rbac';

// Dispatch order transition helpers
export * from './dispatch-transitions';
