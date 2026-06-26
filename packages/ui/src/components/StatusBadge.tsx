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

export const StatusBadge = ({ status, ...props }: StatusBadgeProps) => {
  const variant = statusVariantMap[status] || 'default';
  return <Badge variant={variant} {...props}>{status}</Badge>;
};
