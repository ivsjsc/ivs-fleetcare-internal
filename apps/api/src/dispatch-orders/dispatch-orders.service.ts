import { Injectable, NotFoundException } from "@nestjs/common";
import { DispatchOrderEventType, DispatchOrderStatus } from "@fleetcare/types";
import { PrismaService } from "../prisma/prisma.service";
import {
  CreateDispatchOrderDto,
  DispatchOrderEventDto,
  UpdateDispatchOrderDto,
} from "./dto/dispatch-order.dto";
import { DispatchOrderTransitionService } from "./dispatch-order-transition.service";

@Injectable()
export class DispatchOrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly transitionService: DispatchOrderTransitionService,
  ) {}

  findAll() {
    return this.prisma.dispatchOrder.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        driver: true,
        vehicle: true,
        pickupLocation: true,
        deliveryLocation: true,
        events: {
          orderBy: { timestamp: "desc" },
        },
      },
    });
  }

  async findOne(id: string) {
    const order = await this.prisma.dispatchOrder.findUnique({
      where: { id },
      include: {
        driver: true,
        vehicle: true,
        pickupLocation: true,
        deliveryLocation: true,
        events: {
          orderBy: { timestamp: "desc" },
        },
      },
    });

    if (!order) {
      throw new NotFoundException("Dispatch order not found");
    }

    return order;
  }

  create(dto: CreateDispatchOrderDto) {
    return this.prisma.dispatchOrder.create({
      data: {
        ...dto,
        scheduledTime: dto.scheduledTime ? new Date(dto.scheduledTime) : null,
      },
    });
  }

  update(id: string, dto: UpdateDispatchOrderDto) {
    return this.prisma.dispatchOrder.update({
      where: { id },
      data: {
        ...dto,
        completedTime: dto.completedTime ? new Date(dto.completedTime) : undefined,
      },
    });
  }

  remove(id: string) {
    return this.prisma.dispatchOrder.delete({
      where: { id },
    });
  }

  async addEvent(id: string, dto: DispatchOrderEventDto) {
    const order = await this.prisma.dispatchOrder.findUnique({
      where: { id },
      select: { id: true, status: true },
    });

    if (!order) {
      throw new NotFoundException("Dispatch order not found");
    }

    this.transitionService.validate(dto);

    const nextStatus = dto.nextStatus;

    const event = await this.prisma.dispatchOrderEvent.create({
      data: {
        dispatchOrderId: id,
        eventType: nextStatus as unknown as DispatchOrderEventType,
        notes: dto.notes,
      },
    });

    await this.prisma.dispatchOrder.update({
      where: { id },
      data: {
        status: nextStatus,
        completedTime:
          nextStatus === DispatchOrderStatus.COMPLETED ? new Date() : undefined,
      },
    });

    return event;
  }

  findEvents(id: string) {
    return this.prisma.dispatchOrderEvent.findMany({
      where: { dispatchOrderId: id },
      orderBy: { timestamp: "desc" },
    });
  }
}
