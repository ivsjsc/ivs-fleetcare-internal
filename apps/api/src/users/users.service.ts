import { Injectable } from "@nestjs/common";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";

@Injectable()
export class UsersService {
  findAll() {
    return { endpoint: "users.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "users.findOne", id, implemented: false };
  }

  create(dto: CreateUserDto) {
    return { endpoint: "users.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateUserDto) {
    return { endpoint: "users.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "users.remove", id, implemented: false };
  }
}
