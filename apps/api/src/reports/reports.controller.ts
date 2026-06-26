import { Controller, Get, Query } from "@nestjs/common";
import { ReportQueryDto } from "./dto/report-query.dto";
import { ReportsService } from "./reports.service";

@Controller("reports")
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get()
  getOverview(@Query() query: ReportQueryDto) {
    return this.reportsService.getOverview(query);
  }

  @Get("dispatch-orders")
  getDispatchOrders(@Query() query: ReportQueryDto) {
    return this.reportsService.getDispatchOrders(query);
  }

  @Get("vehicle-usage")
  getVehicleUsage(@Query() query: ReportQueryDto) {
    return this.reportsService.getVehicleUsage(query);
  }

  @Get("driver-activity")
  getDriverActivity(@Query() query: ReportQueryDto) {
    return this.reportsService.getDriverActivity(query);
  }

  @Get("expenses")
  getExpenses(@Query() query: ReportQueryDto) {
    return this.reportsService.getExpenses(query);
  }

  @Get("maintenance")
  getMaintenance(@Query() query: ReportQueryDto) {
    return this.reportsService.getMaintenance(query);
  }
}
