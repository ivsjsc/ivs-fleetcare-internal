import { Injectable } from "@nestjs/common";
import { CreateLocationDto, UpdateLocationDto } from "./dto/location.dto";

@Injectable()
export class LocationsService {
  findAll() {
    return { endpoint: "locations.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "locations.findOne", id, implemented: false };
  }

  create(dto: CreateLocationDto) {
    return { endpoint: "locations.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateLocationDto) {
    return { endpoint: "locations.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "locations.remove", id, implemented: false };
  }
}
