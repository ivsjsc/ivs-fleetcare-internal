import { UserRole } from './index';

// Role permissions mapping
export const rolePermissions: Record<UserRole, string[]> = {
  OWNER: [
    'view:dashboard',
    'view:reports',
    'manage:users',
    'manage:permissions',
    'manage:vehicles',
    'manage:drivers',
    'manage:locations',
    'manage:dispatch_orders',
    'manage:expenses',
    'manage:maintenance',
    'view:gps',
    'manage:settings',
  ],
  OPERATIONS_MANAGER: [
    'view:dashboard',
    'view:reports',
    'manage:dispatch_orders',
    'view:vehicles',
    'view:drivers',
    'view:locations',
    'manage:expenses',
    'manage:maintenance',
    'view:gps',
  ],
  YARD_WAREHOUSE_MANAGER: [
    'view:dispatch_orders',
    'confirm:arrivals',
    'confirm:departures',
    'view:loading_status',
    'add:operational_notes',
    'view:vehicles',
    'view:drivers',
  ],
  DRIVER: [
    'view:own_dispatch_orders',
    'update:trip_status',
    'submit:gps_location',
    'submit:expenses',
    'upload:receipts',
    'report:issues',
    'view:own_history',
  ],
  DATA_ENTRY: [
    'enter:data',
    'update:data',
  ],
  EXPENSE_STAFF: [
    'manage:expenses',
    'approve:expenses',
    'reject:expenses',
    'view:expense_reports',
  ],
  MAINTENANCE_STAFF: [
    'manage:maintenance',
    'schedule:maintenance',
    'view:maintenance_history',
    'update:maintenance_status',
  ],
};

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: UserRole, permission: string): boolean {
  return rolePermissions[role]?.includes(permission) || false;
}

/**
 * Check if a role has any of the specified permissions
 */
export function hasAnyPermission(role: UserRole, permissions: string[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

/**
 * Check if a role has all of the specified permissions
 */
export function hasAllPermissions(role: UserRole, permissions: string[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(role: UserRole): string[] {
  return rolePermissions[role] || [];
}
