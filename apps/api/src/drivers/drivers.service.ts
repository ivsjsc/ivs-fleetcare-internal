import { Injectable } from "@nestjs/common";
import { CreateDriverDto, UpdateDriverDto } from "./dto/driver.dto";

@Injectable()
export class DriversService {
  findAll() {
    return { endpoint: "drivers.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "drivers.findOne", id, implemented: false };
  }

  create(dto: CreateDriverDto) {
    return { endpoint: "drivers.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateDriverDto) {
    return { endpoint: "drivers.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "drivers.remove", id, implemented: false };
  }
}
