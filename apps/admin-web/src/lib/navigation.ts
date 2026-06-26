import { UserRole } from '@fleetcare/types';

export type NavigationItem = {
  label: string;
  href: string;
  roles: UserRole[];
  badge?: string;
};

const allAdminRoles = [
  UserRole.OWNER,
  UserRole.OPERATIONS_MANAGER,
  UserRole.YARD_WAREHOUSE_MANAGER,
  UserRole.EXPENSE_STAFF,
  UserRole.MAINTENANCE_STAFF,
  UserRole.DATA_ENTRY,
];

export const currentOrganization = {
  name: 'Công ty Vận tải Minh An',
  plan: 'Gói Pro',
};

export const currentUser = {
  name: 'Nguyễn Minh Quân',
  role: UserRole.OWNER,
};

export const navigationItems: NavigationItem[] = [
  { label: 'Tổng quan', href: '/', roles: allAdminRoles },
  { label: 'Bản đồ xe', href: '/map', roles: allAdminRoles, badge: 'live' },
  {
    label: 'Phiếu điều xe',
    href: '/dispatch-orders',
    roles: [
      UserRole.OWNER,
      UserRole.OPERATIONS_MANAGER,
      UserRole.YARD_WAREHOUSE_MANAGER,
      UserRole.DATA_ENTRY,
    ],
  },
  { label: 'Xe', href: '/vehicles', roles: allAdminRoles },
  { label: 'Tài xế', href: '/drivers', roles: allAdminRoles },
  {
    label: 'Địa điểm',
    href: '/locations',
    roles: [
      UserRole.OWNER,
      UserRole.OPERATIONS_MANAGER,
      UserRole.YARD_WAREHOUSE_MANAGER,
      UserRole.DATA_ENTRY,
    ],
  },
  {
    label: 'Chi phí',
    href: '/expenses',
    roles: [UserRole.OWNER, UserRole.OPERATIONS_MANAGER, UserRole.EXPENSE_STAFF],
  },
  {
    label: 'Bảo trì',
    href: '/maintenance',
    roles: [
      UserRole.OWNER,
      UserRole.OPERATIONS_MANAGER,
      UserRole.MAINTENANCE_STAFF,
    ],
  },
  { label: 'Báo cáo', href: '/reports', roles: allAdminRoles },
  {
    label: 'Người dùng & phân quyền',
    href: '/users',
    roles: [UserRole.OWNER],
  },
  { label: 'Cài đặt', href: '/settings', roles: [UserRole.OWNER] },
];

export function getNavigationForRole(role: UserRole): NavigationItem[] {
  return navigationItems.filter((item) => item.roles.includes(role));
}

export function getPageTitle(pathname: string): string {
  const item = navigationItems
    .filter((navigationItem) => navigationItem.href !== '/')
    .find((navigationItem) => pathname.startsWith(navigationItem.href));

  return item?.label ?? 'Tổng quan';
}
