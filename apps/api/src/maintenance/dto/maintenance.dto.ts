import { MaintenanceStatus, MaintenanceType } from "@fleetcare/types";
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from "class-validator";

export class CreateMaintenanceRecordDto {
  @IsString()
  organizationId!: string;

  @IsString()
  vehicleId!: string;

  @IsEnum(MaintenanceType)
  type!: MaintenanceType;

  @IsString()
  description!: string;

  @IsOptional()
  @IsNumber()
  cost?: number;

  @IsDateString()
  date!: string;

  @IsOptional()
  @IsString()
  performedBy?: string;
}

export class UpdateMaintenanceRecordDto {
  @IsOptional()
  @IsEnum(MaintenanceStatus)
  status?: MaintenanceStatus;

  @IsOptional()
  @IsString()
  description?: string;
}
