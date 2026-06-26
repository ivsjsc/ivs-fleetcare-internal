import { Injectable } from "@nestjs/common";
import { SignalStatus } from "@fleetcare/types";

const ONLINE_THRESHOLD_MS = 2 * 60 * 1000;
const DELAYED_THRESHOLD_MS = 15 * 60 * 1000;

@Injectable()
export class GpsSignalService {
  getSignalStatus(lastSeen?: Date | null, now = new Date()): SignalStatus {
    if (!lastSeen) {
      return SignalStatus.NO_DATA;
    }

    const ageMs = now.getTime() - lastSeen.getTime();

    if (ageMs <= ONLINE_THRESHOLD_MS) {
      return SignalStatus.ONLINE;
    }

    if (ageMs <= DELAYED_THRESHOLD_MS) {
      return SignalStatus.DELAYED;
    }

    return SignalStatus.LOST_SIGNAL;
  }
}
