import { VehicleStatus } from "@fleetcare/types";
import { IsEnum, IsInt, IsOptional, IsString, Min } from "class-validator";

export class CreateVehicleDto {
  @IsString()
  organizationId!: string;

  @IsString()
  plateNumber!: string;

  @IsString()
  vehicleType!: string;

  @IsOptional()
  @IsString()
  make?: string;

  @IsOptional()
  @IsString()
  model?: string;

  @IsOptional()
  @IsInt()
  @Min(1900)
  year?: number;

  @IsOptional()
  @IsEnum(VehicleStatus)
  status?: VehicleStatus;
}

export class UpdateVehicleDto {
  @IsOptional()
  @IsString()
  plateNumber?: string;

  @IsOptional()
  @IsString()
  vehicleType?: string;

  @IsOptional()
  @IsEnum(VehicleStatus)
  status?: VehicleStatus;
}
