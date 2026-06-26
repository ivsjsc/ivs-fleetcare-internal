import { Module } from "@nestjs/common";
import { DispatchOrderTransitionService } from "./dispatch-order-transition.service";
import { DispatchOrdersController } from "./dispatch-orders.controller";
import { DispatchOrdersService } from "./dispatch-orders.service";

@Module({
  controllers: [DispatchOrdersController],
  providers: [DispatchOrdersService, DispatchOrderTransitionService],
})
export class DispatchOrdersModule {}
