import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateDriverDto, UpdateDriverDto } from "./dto/driver.dto";

@Injectable()
export class DriversService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const drivers = await this.prisma.driver.findMany({
      orderBy: { createdAt: "desc" },
    });

    return Promise.all(drivers.map((driver) => this.hydrateDriver(driver)));
  }

  async findOne(id: string) {
    const driver = await this.prisma.driver.findUnique({
      where: { id },
    });

    if (!driver) {
      throw new NotFoundException("Driver not found");
    }

    return this.hydrateDriver(driver);
  }

  async create(dto: CreateDriverDto) {
    return this.prisma.driver.create({
      data: dto,
    });
  }

  async update(id: string, dto: UpdateDriverDto) {
    return this.prisma.driver.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    return this.prisma.driver.delete({
      where: { id },
    });
  }

  private async hydrateDriver(driver: {
    id: string;
    organizationId: string;
    userId: string | null;
    name: string;
    phone: string;
    licenseNumber: string | null;
    status: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
    const [user, activeOrder, vehicle] = await Promise.all([
      driver.userId
        ? this.prisma.user.findUnique({
            where: { id: driver.userId },
            select: {
              id: true,
              email: true,
              role: true,
              profile: true,
            },
          })
        : Promise.resolve(null),
      this.prisma.dispatchOrder.findFirst({
        where: {
          driverId: driver.id,
          status: {
            notIn: ["COMPLETED", "CANCELLED"],
          },
        },
        orderBy: { updatedAt: "desc" },
      }),
      this.prisma.dispatchOrder.findFirst({
        where: {
          driverId: driver.id,
          status: {
            notIn: ["COMPLETED", "CANCELLED"],
          },
        },
        orderBy: { updatedAt: "desc" },
        select: {
          vehicle: {
            select: {
              id: true,
              plateNumber: true,
              vehicleType: true,
            },
          },
        },
      }),
    ]);

    return {
      ...driver,
      user,
      activeOrder,
      vehicle: vehicle?.vehicle ?? null,
    };
  }
}
