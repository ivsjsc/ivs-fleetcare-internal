import { GpsSourceType } from "@fleetcare/types";
import {
  IsEnum,
  IsLatitude,
  IsLongitude,
  IsNumber,
  IsOptional,
  IsString,
} from "class-validator";

export class CreateVehicleLocationDto {
  @IsString()
  vehicleId!: string;

  @IsLatitude()
  latitude!: number;

  @IsLongitude()
  longitude!: number;

  @IsEnum(GpsSourceType)
  sourceType!: GpsSourceType;

  @IsOptional()
  @IsNumber()
  accuracy?: number;
}

export class DeviceStatusQueryDto {
  @IsOptional()
  @IsString()
  lastSeen?: string;
}
