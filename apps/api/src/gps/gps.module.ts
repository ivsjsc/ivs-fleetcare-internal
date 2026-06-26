import { Module } from "@nestjs/common";
import { GpsController } from "./gps.controller";
import { GpsService } from "./gps.service";
import { GpsSignalService } from "./gps-signal.service";

@Module({
  controllers: [GpsController],
  providers: [GpsService, GpsSignalService],
})
export class GpsModule {}
