import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { CreateVehicleLocationDto, DeviceStatusQueryDto } from "./dto/gps.dto";
import { GpsService } from "./gps.service";

@Controller("gps")
export class GpsController {
  constructor(private readonly gpsService: GpsService) {}

  @Get("vehicles/:id/locations")
  findVehicleLocations(@Param("id") vehicleId: string) {
    return this.gpsService.findVehicleLocations(vehicleId);
  }

  @Post("locations")
  createLocation(@Body() dto: CreateVehicleLocationDto) {
    return this.gpsService.createLocation(dto);
  }

  @Get("devices")
  findDevices() {
    return this.gpsService.findDevices();
  }

  @Get("devices/:id/status")
  getDeviceStatus(
    @Param("id") id: string,
    @Query() query: DeviceStatusQueryDto,
  ) {
    return this.gpsService.getDeviceStatus(id, query.lastSeen);
  }
}
