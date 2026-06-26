import { Injectable } from "@nestjs/common";
import { ReportQueryDto } from "./dto/report-query.dto";

@Injectable()
export class ReportsService {
  getOverview(query: ReportQueryDto) {
    return { endpoint: "reports.overview", query, implemented: false };
  }

  getDispatchOrders(query: ReportQueryDto) {
    return { endpoint: "reports.dispatchOrders", query, implemented: false };
  }

  getVehicleUsage(query: ReportQueryDto) {
    return { endpoint: "reports.vehicleUsage", query, implemented: false };
  }

  getDriverActivity(query: ReportQueryDto) {
    return { endpoint: "reports.driverActivity", query, implemented: false };
  }

  getExpenses(query: ReportQueryDto) {
    return { endpoint: "reports.expenses", query, implemented: false };
  }

  getMaintenance(query: ReportQueryDto) {
    return { endpoint: "reports.maintenance", query, implemented: false };
  }
}
