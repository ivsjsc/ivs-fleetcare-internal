import { Injectable } from "@nestjs/common";
import { CreateVehicleLocationDto } from "./dto/gps.dto";
import { GpsSignalService } from "./gps-signal.service";

@Injectable()
export class GpsService {
  constructor(private readonly gpsSignalService: GpsSignalService) {}

  findVehicleLocations(vehicleId: string) {
    return {
      endpoint: "gps.findVehicleLocations",
      vehicleId,
      implemented: false,
    };
  }

  createLocation(dto: CreateVehicleLocationDto) {
    return { endpoint: "gps.createLocation", dto, implemented: false };
  }

  findDevices() {
    return { endpoint: "gps.findDevices", implemented: false };
  }

  getDeviceStatus(id: string, lastSeen?: string) {
    const parsedLastSeen = lastSeen ? new Date(lastSeen) : null;

    return {
      endpoint: "gps.getDeviceStatus",
      id,
      signalStatus: this.gpsSignalService.getSignalStatus(parsedLastSeen),
      implemented: false,
    };
  }
}
