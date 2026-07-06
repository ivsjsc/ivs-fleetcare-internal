import { Injectable, NotFoundException } from "@nestjs/common";
import { GpsSourceType } from "@fleetcare/types";
import { CreateVehicleLocationDto } from "./dto/gps.dto";
import { GpsSignalService } from "./gps-signal.service";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class GpsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gpsSignalService: GpsSignalService,
  ) {}

  findVehicleLocations(vehicleId: string) {
    return this.prisma.vehicleLocation.findMany({
      where: { vehicleId },
      orderBy: { timestamp: "desc" },
    });
  }

  async createLocation(dto: CreateVehicleLocationDto) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id: dto.vehicleId },
    });

    if (!vehicle) {
      throw new NotFoundException("Vehicle not found");
    }

    const createdLocation = await this.prisma.vehicleLocation.create({
      data: {
        vehicleId: dto.vehicleId,
        latitude: dto.latitude,
        longitude: dto.longitude,
        sourceType: dto.sourceType,
        accuracy: dto.accuracy,
      },
    });

    const signalStatus = this.gpsSignalService.getSignalStatus(
      createdLocation.timestamp,
    );

    await this.prisma.gPSDevice.upsert({
      where: { vehicleId: dto.vehicleId },
      create: {
        vehicleId: dto.vehicleId,
        deviceId: `device-${dto.vehicleId}`,
        deviceType:
          dto.sourceType === GpsSourceType.VEHICLE_GPS_DEVICE
            ? "VEHICLE_DEVICE"
            : "DRIVER_PHONE",
        status: signalStatus,
        lastSeen: createdLocation.timestamp,
      },
      update: {
        status: signalStatus,
        lastSeen: createdLocation.timestamp,
      },
    });

    return createdLocation;
  }

  findDevices() {
    return this.prisma.gPSDevice.findMany({
      orderBy: { updatedAt: "desc" },
      include: {
        vehicle: true,
      },
    });
  }

  async getDeviceStatus(id: string, lastSeen?: string) {
    const parsedLastSeen = lastSeen ? new Date(lastSeen) : null;
    const device = await this.prisma.gPSDevice.findUnique({
      where: { id },
    });

    return {
      device,
      signalStatus: this.gpsSignalService.getSignalStatus(parsedLastSeen),
    };
  }
}
