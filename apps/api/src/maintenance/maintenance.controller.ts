import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import {
  CreateMaintenanceRecordDto,
  UpdateMaintenanceRecordDto,
} from "./dto/maintenance.dto";
import { MaintenanceService } from "./maintenance.service";

@Controller("maintenance")
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) {}

  @Get()
  findAll() {
    return this.maintenanceService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.maintenanceService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMaintenanceRecordDto) {
    return this.maintenanceService.create(dto);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateMaintenanceRecordDto) {
    return this.maintenanceService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.maintenanceService.remove(id);
  }
}
