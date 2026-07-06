import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import {
  CreateMaintenanceRecordDto,
  UpdateMaintenanceRecordDto,
} from "./dto/maintenance.dto";

@Injectable()
export class MaintenanceService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.maintenanceRecord.findMany({
      orderBy: { date: "desc" },
      include: {
        vehicle: true,
      },
    });
  }

  async findOne(id: string) {
    const record = await this.prisma.maintenanceRecord.findUnique({
      where: { id },
      include: { vehicle: true },
    });

    if (!record) {
      throw new NotFoundException("Maintenance record not found");
    }

    return record;
  }

  create(dto: CreateMaintenanceRecordDto) {
    return this.prisma.maintenanceRecord.create({
      data: dto,
    });
  }

  update(id: string, dto: UpdateMaintenanceRecordDto) {
    return this.prisma.maintenanceRecord.update({
      where: { id },
      data: dto,
    });
  }

  remove(id: string) {
    return this.prisma.maintenanceRecord.delete({
      where: { id },
    });
  }
}
