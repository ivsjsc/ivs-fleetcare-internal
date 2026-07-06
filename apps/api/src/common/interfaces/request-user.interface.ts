import { UserRole } from "@fleetcare/types";

export interface RequestUser {
  id: string;
  organizationId: string;
  email: string;
  role: UserRole;
  name?: string;
}
