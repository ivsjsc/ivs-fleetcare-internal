import { DispatchOrderStatus } from './index';

/**
 * Valid status transitions for dispatch orders
 * Maps current status to allowed next statuses
 */
export const dispatchOrderTransitions: Record<DispatchOrderStatus, DispatchOrderStatus[]> = {
  [DispatchOrderStatus.DRAFT]: [DispatchOrderStatus.ASSIGNED, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.ASSIGNED]: [DispatchOrderStatus.DRIVER_ACCEPTED, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.DRIVER_ACCEPTED]: [DispatchOrderStatus.ARRIVED_PICKUP, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.ARRIVED_PICKUP]: [DispatchOrderStatus.LOADED, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.LOADED]: [DispatchOrderStatus.IN_TRANSIT, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.IN_TRANSIT]: [DispatchOrderStatus.ARRIVED_DROPOFF, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.ARRIVED_DROPOFF]: [DispatchOrderStatus.COMPLETED, DispatchOrderStatus.CANCELLED],
  [DispatchOrderStatus.COMPLETED]: [], // Terminal state
  [DispatchOrderStatus.CANCELLED]: [], // Terminal state
};

/**
 * Check if a status transition is valid
 */
export function canTransitionStatus(
  currentStatus: DispatchOrderStatus,
  nextStatus: DispatchOrderStatus
): boolean {
  const allowedTransitions = dispatchOrderTransitions[currentStatus] || [];
  return allowedTransitions.includes(nextStatus);
}

/**
 * Get all valid next statuses for a current status
 */
export function getNextStatuses(currentStatus: DispatchOrderStatus): DispatchOrderStatus[] {
  return dispatchOrderTransitions[currentStatus] || [];
}

/**
 * Check if a status is a terminal state
 */
export function isTerminalStatus(status: DispatchOrderStatus): boolean {
  return status === 'COMPLETED' || status === 'CANCELLED';
}

/**
 * Get the event type for a status transition
 */
export function getEventTypeForTransition(
  nextStatus: DispatchOrderStatus
): DispatchOrderStatus {
  // The event type matches the status name for most transitions
  return nextStatus;
}

/**
 * Validate and transition status with error handling
 */
export function transitionStatus(
  currentStatus: DispatchOrderStatus,
  nextStatus: DispatchOrderStatus
): { success: boolean; error?: string } {
  if (currentStatus === nextStatus) {
    return { success: false, error: 'Cannot transition to the same status' };
  }

  if (!canTransitionStatus(currentStatus, nextStatus)) {
    return {
      success: false,
      error: `Cannot transition from ${currentStatus} to ${nextStatus}`,
    };
  }

  if (isTerminalStatus(currentStatus)) {
    return {
      success: false,
      error: `Cannot transition from terminal status ${currentStatus}`,
    };
  }

  return { success: true };
}
