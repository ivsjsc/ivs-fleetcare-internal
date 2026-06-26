import {
  ExpenseType,
  GpsSourceType,
  LocationType,
  MaintenanceType,
  UserRole,
} from '@fleetcare/types';

export const gpsSourceLabels: Record<GpsSourceType, string> = {
  [GpsSourceType.DRIVER_PHONE]: 'Điện thoại tài xế',
  [GpsSourceType.VEHICLE_GPS_DEVICE]: 'Thiết bị GPS xe',
};

export const locationTypeLabels: Record<LocationType, string> = {
  [LocationType.YARD]: 'Bãi xe',
  [LocationType.WAREHOUSE]: 'Kho',
  [LocationType.CONSTRUCTION_SITE]: 'Công trình',
  [LocationType.PICKUP_POINT]: 'Điểm lấy hàng',
  [LocationType.DROPOFF_POINT]: 'Điểm giao hàng',
  [LocationType.FARM]: 'Nông trại',
  [LocationType.FACTORY]: 'Nhà máy',
  [LocationType.OTHER]: 'Khác',
};

export const expenseTypeLabels: Record<ExpenseType, string> = {
  [ExpenseType.FUEL]: 'Nhiên liệu',
  [ExpenseType.TOLL_FEE]: 'Phí cầu đường',
  [ExpenseType.LOADING_UNLOADING]: 'Bốc dỡ',
  [ExpenseType.PARKING]: 'Đỗ xe',
  [ExpenseType.DRIVER_ALLOWANCE]: 'Phụ cấp tài xế',
  [ExpenseType.REPAIR]: 'Sửa chữa',
  [ExpenseType.MAINTENANCE]: 'Bảo trì',
  [ExpenseType.OTHER]: 'Khác',
};

export const maintenanceTypeLabels: Record<MaintenanceType, string> = {
  [MaintenanceType.ROUTINE]: 'Định kỳ',
  [MaintenanceType.REPAIR]: 'Sửa chữa',
  [MaintenanceType.INSPECTION]: 'Kiểm tra',
};

export const roleLabels: Record<UserRole, string> = {
  [UserRole.OWNER]: 'Chủ doanh nghiệp',
  [UserRole.OPERATIONS_MANAGER]: 'Quản lý vận hành',
  [UserRole.YARD_WAREHOUSE_MANAGER]: 'Quản lý kho/bãi',
  [UserRole.DRIVER]: 'Tài xế',
  [UserRole.DATA_ENTRY]: 'Nhập liệu',
  [UserRole.EXPENSE_STAFF]: 'Nhân sự chi phí',
  [UserRole.MAINTENANCE_STAFF]: 'Nhân sự bảo trì',
};
