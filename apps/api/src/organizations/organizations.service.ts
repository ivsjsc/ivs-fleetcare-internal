import { Injectable } from "@nestjs/common";
import {
  CreateOrganizationDto,
  UpdateOrganizationDto,
} from "./dto/organization.dto";

@Injectable()
export class OrganizationsService {
  findAll() {
    return { endpoint: "organizations.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "organizations.findOne", id, implemented: false };
  }

  create(dto: CreateOrganizationDto) {
    return { endpoint: "organizations.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateOrganizationDto) {
    return { endpoint: "organizations.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "organizations.remove", id, implemented: false };
  }
}
