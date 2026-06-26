import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { CreateDriverDto, UpdateDriverDto } from "./dto/driver.dto";
import { DriversService } from "./drivers.service";

@Controller("drivers")
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  @Get()
  findAll() {
    return this.driversService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.driversService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateDriverDto) {
    return this.driversService.create(dto);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateDriverDto) {
    return this.driversService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.driversService.remove(id);
  }
}
