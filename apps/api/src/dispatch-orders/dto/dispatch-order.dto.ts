import { DispatchOrderStatus } from "@fleetcare/types";
import { IsDateString, IsEnum, IsOptional, IsString } from "class-validator";

export class CreateDispatchOrderDto {
  @IsString()
  organizationId!: string;

  @IsString()
  driverId!: string;

  @IsString()
  vehicleId!: string;

  @IsString()
  pickupLocationId!: string;

  @IsString()
  deliveryLocationId!: string;

  @IsOptional()
  @IsDateString()
  scheduledTime?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateDispatchOrderDto {
  @IsOptional()
  @IsEnum(DispatchOrderStatus)
  status?: DispatchOrderStatus;

  @IsOptional()
  @IsDateString()
  completedTime?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class DispatchOrderEventDto {
  @IsEnum(DispatchOrderStatus)
  currentStatus!: DispatchOrderStatus;

  @IsEnum(DispatchOrderStatus)
  nextStatus!: DispatchOrderStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
