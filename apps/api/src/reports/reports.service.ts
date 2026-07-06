import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ReportQueryDto } from "./dto/report-query.dto";

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview(query: ReportQueryDto) {
    const [vehicles, dispatchOrders, expenses, maintenance] = await Promise.all([
      this.prisma.vehicle.count({
        where: this.organizationWhere(query.organizationId),
      }),
      this.prisma.dispatchOrder.count({
        where: this.organizationWhere(query.organizationId),
      }),
      this.prisma.expense.count({
        where: this.organizationWhere(query.organizationId),
      }),
      this.prisma.maintenanceRecord.count({
        where: this.organizationWhere(query.organizationId),
      }),
    ]);

    return {
      vehicles,
      dispatchOrders,
      expenses,
      maintenance,
    };
  }

  getDispatchOrders(query: ReportQueryDto) {
    return this.prisma.dispatchOrder.groupBy({
      by: ["status"],
      where: this.organizationWhere(query.organizationId),
      _count: {
        status: true,
      },
    });
  }

  getVehicleUsage(query: ReportQueryDto) {
    return this.prisma.vehicle.groupBy({
      by: ["status"],
      where: this.organizationWhere(query.organizationId),
      _count: {
        status: true,
      },
    });
  }

  getDriverActivity(query: ReportQueryDto) {
    return this.prisma.driver.findMany({
      where: this.organizationWhere(query.organizationId),
      include: {
        dispatchOrders: true,
      },
    });
  }

  getExpenses(query: ReportQueryDto) {
    return this.prisma.expense.groupBy({
      by: ["type", "status"],
      where: this.organizationWhere(query.organizationId),
      _sum: {
        amount: true,
      },
    });
  }

  getMaintenance(query: ReportQueryDto) {
    return this.prisma.maintenanceRecord.groupBy({
      by: ["status", "type"],
      where: this.organizationWhere(query.organizationId),
      _sum: {
        cost: true,
      },
    });
  }

  private organizationWhere(organizationId?: string) {
    return organizationId ? { organizationId } : undefined;
  }
}
