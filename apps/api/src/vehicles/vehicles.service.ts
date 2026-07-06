import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateVehicleDto, UpdateVehicleDto } from "./dto/vehicle.dto";

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const vehicles = await this.prisma.vehicle.findMany({
      orderBy: { createdAt: "desc" },
    });

    return Promise.all(vehicles.map((vehicle) => this.hydrateVehicle(vehicle)));
  }

  async findOne(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
    });

    if (!vehicle) {
      throw new NotFoundException("Vehicle not found");
    }

    return this.hydrateVehicle(vehicle);
  }

  async create(dto: CreateVehicleDto) {
    return this.prisma.vehicle.create({
      data: dto,
    });
  }

  async update(id: string, dto: UpdateVehicleDto) {
    return this.prisma.vehicle.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    return this.prisma.vehicle.delete({
      where: { id },
    });
  }

  async getCurrentLocation(id: string) {
    const latestLocation = await this.prisma.vehicleLocation.findFirst({
      where: { vehicleId: id },
      orderBy: { timestamp: "desc" },
    });

    const gpsDevice = await this.prisma.gPSDevice.findUnique({
      where: { vehicleId: id },
    });

    return {
      vehicleId: id,
      latestLocation,
      gpsDevice,
    };
  }

  private async hydrateVehicle(vehicle: {
    id: string;
    organizationId: string;
    plateNumber: string;
    vehicleType: string;
    make: string | null;
    model: string | null;
    year: number | null;
    status: string;
    gpsDeviceId: string | null;
    createdAt: Date;
    updatedAt: Date;
  }) {
    const [latestLocation, currentOrder, gpsDevice] = await Promise.all([
      this.prisma.vehicleLocation.findFirst({
        where: { vehicleId: vehicle.id },
        orderBy: { timestamp: "desc" },
      }),
      this.prisma.dispatchOrder.findFirst({
        where: {
          vehicleId: vehicle.id,
          status: {
            notIn: ["COMPLETED", "CANCELLED"],
          },
        },
        orderBy: { updatedAt: "desc" },
        include: {
          driver: true,
          pickupLocation: true,
          deliveryLocation: true,
        },
      }),
      vehicle.gpsDeviceId
        ? this.prisma.gPSDevice.findUnique({
            where: { vehicleId: vehicle.id },
          })
        : Promise.resolve(null),
    ]);

    return {
      ...vehicle,
      latestLocation,
      currentOrder,
      gpsDevice,
    };
  }
}
