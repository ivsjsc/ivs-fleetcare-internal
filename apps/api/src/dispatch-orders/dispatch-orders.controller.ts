import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import {
  CreateDispatchOrderDto,
  DispatchOrderEventDto,
  UpdateDispatchOrderDto,
} from "./dto/dispatch-order.dto";
import { DispatchOrdersService } from "./dispatch-orders.service";

@Controller("dispatch-orders")
export class DispatchOrdersController {
  constructor(private readonly dispatchOrdersService: DispatchOrdersService) {}

  @Get()
  findAll() {
    return this.dispatchOrdersService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.dispatchOrdersService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateDispatchOrderDto) {
    return this.dispatchOrdersService.create(dto);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() dto: UpdateDispatchOrderDto) {
    return this.dispatchOrdersService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.dispatchOrdersService.remove(id);
  }

  @Post(":id/events")
  addEvent(@Param("id") id: string, @Body() dto: DispatchOrderEventDto) {
    return this.dispatchOrdersService.addEvent(id, dto);
  }

  @Get(":id/events")
  findEvents(@Param("id") id: string) {
    return this.dispatchOrdersService.findEvents(id);
  }
}
