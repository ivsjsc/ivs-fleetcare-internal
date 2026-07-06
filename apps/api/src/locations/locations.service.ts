import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateLocationDto, UpdateLocationDto } from "./dto/location.dto";

@Injectable()
export class LocationsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.location.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(id: string) {
    const location = await this.prisma.location.findUnique({
      where: { id },
    });

    if (!location) {
      throw new NotFoundException("Location not found");
    }

    return location;
  }

  create(dto: CreateLocationDto) {
    return this.prisma.location.create({
      data: dto,
    });
  }

  update(id: string, dto: UpdateLocationDto) {
    return this.prisma.location.update({
      where: { id },
      data: dto,
    });
  }

  remove(id: string) {
    return this.prisma.location.delete({
      where: { id },
    });
  }
}
