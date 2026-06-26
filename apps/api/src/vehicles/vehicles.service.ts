import { Injectable } from "@nestjs/common";
import { CreateVehicleDto, UpdateVehicleDto } from "./dto/vehicle.dto";

@Injectable()
export class VehiclesService {
  findAll() {
    return { endpoint: "vehicles.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "vehicles.findOne", id, implemented: false };
  }

  create(dto: CreateVehicleDto) {
    return { endpoint: "vehicles.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateVehicleDto) {
    return { endpoint: "vehicles.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "vehicles.remove", id, implemented: false };
  }

  getCurrentLocation(id: string) {
    return {
      endpoint: "vehicles.getCurrentLocation",
      id,
      implemented: false,
    };
  }
}
