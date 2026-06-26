import { Injectable } from "@nestjs/common";
import {
  CreateDispatchOrderDto,
  DispatchOrderEventDto,
  UpdateDispatchOrderDto,
} from "./dto/dispatch-order.dto";
import { DispatchOrderTransitionService } from "./dispatch-order-transition.service";

@Injectable()
export class DispatchOrdersService {
  constructor(
    private readonly transitionService: DispatchOrderTransitionService,
  ) {}

  findAll() {
    return { endpoint: "dispatchOrders.findAll", implemented: false };
  }

  findOne(id: string) {
    return { endpoint: "dispatchOrders.findOne", id, implemented: false };
  }

  create(dto: CreateDispatchOrderDto) {
    return { endpoint: "dispatchOrders.create", dto, implemented: false };
  }

  update(id: string, dto: UpdateDispatchOrderDto) {
    return { endpoint: "dispatchOrders.update", id, dto, implemented: false };
  }

  remove(id: string) {
    return { endpoint: "dispatchOrders.remove", id, implemented: false };
  }

  addEvent(id: string, dto: DispatchOrderEventDto) {
    return {
      endpoint: "dispatchOrders.addEvent",
      id,
      transition: this.transitionService.validate(dto),
      implemented: false,
    };
  }

  findEvents(id: string) {
    return { endpoint: "dispatchOrders.findEvents", id, implemented: false };
  }
}
