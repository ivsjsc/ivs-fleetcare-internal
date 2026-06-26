import { Injectable } from "@nestjs/common";
import {
  CreateMaintenanceRecordDto,
  UpdateMaintenanceRecordDto,
} from "./dto/maintenance.dto";

@Injectable()
export class MaintenanceService {
  findAll() {
    return { endpoint: "maintenance.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "maintenance.findOne", id, implemented: false };
  }

  create(dto: CreateMaintenanceRecordDto) {
    return { endpoint: "maintenance.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateMaintenanceRecordDto) {
    return { endpoint: "maintenance.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "maintenance.remove", id, implemented: false };
  }
}
