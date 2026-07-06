import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create organization
  const organization = await prisma.organization.create({
    data: {
      name: 'FleetCare Demo Company',
      contactInfo: 'contact@fleetcare.demo',
      settings: {},
    },
  });

  console.log('Created organization:', organization.name);

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const owner = await prisma.user.create({
    data: {
      organizationId: organization.id,
      email: 'owner@fleetcare.demo',
      passwordHash: hashedPassword,
      role: 'OWNER',
      profile: { name: 'Owner User' },
    },
  });

  const operationsManager = await prisma.user.create({
    data: {
      organizationId: organization.id,
      email: 'ops@fleetcare.demo',
      passwordHash: hashedPassword,
      role: 'OPERATIONS_MANAGER',
      profile: { name: 'Operations Manager' },
    },
  });

  const driverUser = await prisma.user.create({
    data: {
      organizationId: organization.id,
      email: 'driver@fleetcare.demo',
      passwordHash: hashedPassword,
      role: 'DRIVER',
      profile: { name: 'Driver User' },
    },
  });

  console.log('Created users');

  // Create vehicles
  const vehicle1 = await prisma.vehicle.create({
    data: {
      organizationId: organization.id,
      plateNumber: '60C-12345',
      vehicleType: 'Truck',
      make: 'Isuzu',
      model: 'NQR',
      year: 2022,
      status: 'AVAILABLE',
    },
  });

  const vehicle2 = await prisma.vehicle.create({
    data: {
      organizationId: organization.id,
      plateNumber: '60C-67890',
      vehicleType: 'Van',
      make: 'Toyota',
      model: 'Hiace',
      year: 2023,
      status: 'AVAILABLE',
    },
  });

  console.log('Created vehicles');

  // Create drivers
  const driver1 = await prisma.driver.create({
    data: {
      organizationId: organization.id,
      userId: driverUser.id,
      name: 'Nguyen Van A',
      phone: '0901234567',
      licenseNumber: 'DL-123456',
      status: 'ACTIVE',
    },
  });

  const driver2 = await prisma.driver.create({
    data: {
      organizationId: organization.id,
      name: 'Tran Van B',
      phone: '0909876543',
      licenseNumber: 'DL-789012',
      status: 'ACTIVE',
    },
  });

  console.log('Created drivers');

  // Create locations
  const warehouse = await prisma.location.create({
    data: {
      name: 'Main Warehouse',
      address: '123 Industrial Zone, Hanoi',
      latitude: 21.0285,
      longitude: 105.8542,
      type: 'WAREHOUSE',
      organizationId: organization.id,
      contactPerson: 'Warehouse Manager',
      contactPhone: '0912345678',
    },
  });

  const yard = await prisma.location.create({
    data: {
      name: 'Distribution Yard',
      address: '456 Logistics Street, Hanoi',
      latitude: 21.0150,
      longitude: 105.8400,
      type: 'YARD',
      organizationId: organization.id,
      contactPerson: 'Yard Supervisor',
      contactPhone: '0923456789',
    },
  });

  const constructionSite = await prisma.location.create({
    data: {
      name: 'Construction Site A',
      address: '789 Building Road, Hanoi',
      latitude: 21.0350,
      longitude: 105.8700,
      type: 'CONSTRUCTION_SITE',
      organizationId: organization.id,
      contactPerson: 'Site Manager',
      contactPhone: '0934567890',
    },
  });

  console.log('Created locations');

  // Create dispatch orders
  const dispatchOrder1 = await prisma.dispatchOrder.create({
    data: {
      organizationId: organization.id,
      driverId: driver1.id,
      vehicleId: vehicle1.id,
      pickupLocationId: warehouse.id,
      deliveryLocationId: constructionSite.id,
      status: 'DRAFT',
      scheduledTime: new Date('2024-01-20T08:00:00Z'),
      notes: 'Deliver construction materials',
    },
  });

  const dispatchOrder2 = await prisma.dispatchOrder.create({
    data: {
      organizationId: organization.id,
      driverId: driver2.id,
      vehicleId: vehicle2.id,
      pickupLocationId: yard.id,
      deliveryLocationId: warehouse.id,
      status: 'ASSIGNED',
      scheduledTime: new Date('2024-01-21T09:00:00Z'),
      notes: 'Return empty containers',
    },
  });

  console.log('Created dispatch orders');

  // Create expenses
  await prisma.expense.create({
    data: {
      organizationId: organization.id,
      vehicleId: vehicle1.id,
      driverId: driver1.id,
      dispatchOrderId: dispatchOrder1.id,
      type: 'FUEL',
      amount: 500000,
      currency: 'VND',
      date: new Date('2024-01-19'),
      description: 'Fuel for trip',
      status: 'PENDING',
    },
  });

  await prisma.expense.create({
    data: {
      organizationId: organization.id,
      vehicleId: vehicle2.id,
      type: 'TOLL_FEE',
      amount: 50000,
      currency: 'VND',
      date: new Date('2024-01-18'),
      description: 'Highway toll',
      status: 'APPROVED',
    },
  });

  console.log('Created expenses');

  // Create maintenance records
  await prisma.maintenanceRecord.create({
    data: {
      organizationId: organization.id,
      vehicleId: vehicle1.id,
      type: 'ROUTINE',
      description: 'Oil change and filter replacement',
      cost: 200000,
      date: new Date('2024-01-15'),
      status: 'COMPLETED',
      performedBy: 'Auto Service Center',
    },
  });

  await prisma.maintenanceRecord.create({
    data: {
      organizationId: organization.id,
      vehicleId: vehicle2.id,
      type: 'INSPECTION',
      description: 'Monthly safety inspection',
      cost: 150000,
      date: new Date('2024-01-20'),
      status: 'SCHEDULED',
      performedBy: 'Authorized Inspection Center',
    },
  });

  console.log('Created maintenance records');

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
