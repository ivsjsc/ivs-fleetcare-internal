import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { AuthModule } from "./auth/auth.module";
import { AuthMiddleware } from "./auth/auth.middleware";
import { DispatchOrdersModule } from "./dispatch-orders/dispatch-orders.module";
import { DriversModule } from "./drivers/drivers.module";
import { ExpensesModule } from "./expenses/expenses.module";
import { GpsModule } from "./gps/gps.module";
import { HealthModule } from "./health/health.module";
import { LocationsModule } from "./locations/locations.module";
import { MaintenanceModule } from "./maintenance/maintenance.module";
import { OrganizationsModule } from "./organizations/organizations.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ReportsModule } from "./reports/reports.module";
import { RolesGuard } from "./common/guards/roles.guard";
import { UsersModule } from "./users/users.module";
import { VehiclesModule } from "./vehicles/vehicles.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    OrganizationsModule,
    UsersModule,
    VehiclesModule,
    DriversModule,
    LocationsModule,
    DispatchOrdersModule,
    GpsModule,
    ExpensesModule,
    MaintenanceModule,
    ReportsModule,
    HealthModule,
  ],
  controllers: [],
  providers: [
    AuthMiddleware,
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes("*");
  }
}
