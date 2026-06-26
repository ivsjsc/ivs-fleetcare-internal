import { BadRequestException, Injectable } from "@nestjs/common";
import { transitionStatus } from "@fleetcare/types";
import { DispatchOrderEventDto } from "./dto/dispatch-order.dto";

@Injectable()
export class DispatchOrderTransitionService {
  validate(dto: DispatchOrderEventDto) {
    const result = transitionStatus(dto.currentStatus, dto.nextStatus);

    if (!result.success) {
      throw new BadRequestException(result.error);
    }

    return {
      currentStatus: dto.currentStatus,
      nextStatus: dto.nextStatus,
      valid: true,
    };
  }
}
