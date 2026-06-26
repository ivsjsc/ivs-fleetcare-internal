import React from 'react';
import { Badge, BadgeProps } from './Badge';

export interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: string;
}

const statusVariantMap: Record<string, BadgeProps['variant']> = {
  AVAILABLE: 'success',
  IN_TRIP: 'info',
  LOADING: 'warning',
  MAINTENANCE: 'danger',
  LOST_SIGNAL: 'danger',
  ACTIVE: 'success',
  INACTIVE: 'default',
  DRAFT: 'default',
  ASSIGNED: 'info',
  DRIVER_ACCEPTED: 'info',
  ARRIVED_PICKUP: 'warning',
  LOADED: 'info',
  IN_TRANSIT: 'info',
  ARRIVED_DROPOFF: 'warning',
  COMPLETED: 'success',
  CANCELLED: 'danger',
  SCHEDULED: 'default',
  IN_PROGRESS: 'warning',
  PENDING: 'warning',
  APPROVED: 'success',
  REJECTED: 'danger',
  ONLINE: 'success',
  DELAYED: 'warning',
  NO_DATA: 'default',
};

const statusLabelMap: Record<string, string> = {
  AVAILABLE: 'Sẵn sàng',
  IN_TRIP: 'Đang chạy',
  LOADING: 'Đang bốc dỡ',
  MAINTENANCE: 'Bảo trì',
  LOST_SIGNAL: 'Mất tín hiệu',
  ACTIVE: 'Hoạt động',
  INACTIVE: 'Ngưng hoạt động',
  DRAFT: 'Nháp',
  ASSIGNED: 'Đã phân công',
  DRIVER_ACCEPTED: 'Tài xế đã nhận',
  ARRIVED_PICKUP: 'Đến điểm lấy',
  LOADED: 'Đã bốc hàng',
  IN_TRANSIT: 'Đang vận chuyển',
  ARRIVED_DROPOFF: 'Đến điểm giao',
  COMPLETED: 'Hoàn tất',
  CANCELLED: 'Đã hủy',
  SCHEDULED: 'Đã lên lịch',
  IN_PROGRESS: 'Đang xử lý',
  PENDING: 'Chờ duyệt',
  APPROVED: 'Đã duyệt',
  REJECTED: 'Từ chối',
  ONLINE: 'Trực tuyến',
  DELAYED: 'Cập nhật chậm',
  NO_DATA: 'Chưa có dữ liệu',
};

export const StatusBadge = ({ status, ...props }: StatusBadgeProps) => {
  const variant = statusVariantMap[status] || 'default';
  const label = statusLabelMap[status] || status;

  return (
    <Badge variant={variant} {...props}>
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </Badge>
  );
};
