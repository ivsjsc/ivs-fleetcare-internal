# Data Model

## Core Tables

### Organization
- id
- name
- contact_info
- settings
- created_at
- updated_at

### User
- id
- organization_id
- email
- password_hash
- role (OWNER, OPERATIONS_MANAGER, YARD_WAREHOUSE_MANAGER, DRIVER, EXPENSE_STAFF, MAINTENANCE_STAFF, DATA_ENTRY)
- profile
- created_at
- updated_at

### Vehicle
- id
- organization_id
- plate_number
- vehicle_type
- make
- model
- year
- status (AVAILABLE, IN_TRIP, LOADING, MAINTENANCE, LOST_SIGNAL)
- gps_device_id
- created_at
- updated_at

### Driver
- id
- organization_id
- user_id
- name
- phone
- license_number
- status (ACTIVE, INACTIVE)
- created_at
- updated_at

### Location
- id
- name
- address
- latitude
- longitude
- type (YARD, WAREHOUSE, CONSTRUCTION_SITE, PICKUP_POINT, DROPOFF_POINT, FARM, FACTORY, OTHER)
- organization_id
- created_at
- updated_at

### DispatchOrder
- id
- organization_id
- driver_id
- vehicle_id
- pickup_location_id
- delivery_location_id
- status (DRAFT, ASSIGNED, DRIVER_ACCEPTED, ARRIVED_PICKUP, LOADED, IN_TRANSIT, ARRIVED_DROPOFF, COMPLETED, CANCELLED)
- scheduled_time
- completed_time
- notes
- created_at
- updated_at

### DispatchOrderEvent
- id
- dispatch_order_id
- event_type (ASSIGNED, DRIVER_ACCEPTED, ARRIVED_PICKUP, LOADED, IN_TRANSIT, ARRIVED_DROPOFF, COMPLETED, CANCELLED)
- timestamp
- location (latitude, longitude)
- notes
- created_at

### VehicleLocation
- id
- vehicle_id
- latitude
- longitude
- timestamp
- source_type (DRIVER_PHONE, VEHICLE_GPS_DEVICE)
- accuracy
- created_at

### GPSDevice
- id
- vehicle_id
- device_id
- device_type
- status (ONLINE, DELAYED, LOST_SIGNAL, NO_DATA)
- last_seen
- created_at
- updated_at

### Expense
- id
- organization_id
- vehicle_id
- driver_id
- type (FUEL, TOLL_FEE, LOADING_UNLOADING, PARKING, DRIVER_ALLOWANCE, REPAIR, MAINTENANCE, OTHER)
- amount
- currency
- date
- receipt_url
- description
- status (PENDING, APPROVED, REJECTED)
- created_at
- updated_at

### MaintenanceRecord
- id
- organization_id
- vehicle_id
- type (ROUTINE, REPAIR, INSPECTION)
- description
- cost
- date
- status (SCHEDULED, IN_PROGRESS, COMPLETED)
- performed_by
- created_at
- updated_at

### AuditLog
- id
- organization_id
- user_id
- action
- entity_type
- entity_id
- changes
- timestamp
