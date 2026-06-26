import { UserRole } from "@fleetcare/types";
import {
  IsEmail,
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
} from "class-validator";

export class CreateUserDto {
  @IsString()
  organizationId!: string;

  @IsEmail()
  email!: string;

  @IsString()
  password!: string;

  @IsEnum(UserRole)
  role!: UserRole;

  @IsOptional()
  @IsObject()
  profile?: Record<string, unknown>;
}

export class UpdateUserDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsObject()
  profile?: Record<string, unknown>;
}
