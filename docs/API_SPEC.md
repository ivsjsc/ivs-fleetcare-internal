# API Specification

## Authentication
- JWT-based authentication
- Role-based access control
- Token refresh mechanism

## Endpoints

### Auth
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/refresh
- GET /api/auth/me

### Organizations
- GET /api/organizations
- GET /api/organizations/:id
- POST /api/organizations
- PUT /api/organizations/:id
- DELETE /api/organizations/:id

### Users
- GET /api/users
- GET /api/users/:id
- POST /api/users
- PUT /api/users/:id
- DELETE /api/users/:id

### Vehicles
- GET /api/vehicles
- GET /api/vehicles/:id
- POST /api/vehicles
- PUT /api/vehicles/:id
- DELETE /api/vehicles/:id
- GET /api/vehicles/:id/location

### Drivers
- GET /api/drivers
- GET /api/drivers/:id
- POST /api/drivers
- PUT /api/drivers/:id
- DELETE /api/drivers/:id

### Locations
- GET /api/locations
- GET /api/locations/:id
- POST /api/locations
- PUT /api/locations/:id
- DELETE /api/locations/:id

### Dispatch Orders
- GET /api/dispatch-orders
- GET /api/dispatch-orders/:id
- POST /api/dispatch-orders
- PUT /api/dispatch-orders/:id
- DELETE /api/dispatch-orders/:id
- POST /api/dispatch-orders/:id/events
- GET /api/dispatch-orders/:id/events

### GPS
- GET /api/gps/vehicles/:id/locations
- POST /api/gps/locations (driver phone upload)
- GET /api/gps/devices
- GET /api/gps/devices/:id/status

### Expenses
- GET /api/expenses
- GET /api/expenses/:id
- POST /api/expenses
- PUT /api/expenses/:id
- DELETE /api/expenses/:id
- PUT /api/expenses/:id/approve
- PUT /api/expenses/:id/reject

### Maintenance
- GET /api/maintenance
- GET /api/maintenance/:id
- POST /api/maintenance
- PUT /api/maintenance/:id
- DELETE /api/maintenance/:id

### Audit Logs
- GET /api/audit-logs
- GET /api/audit-logs/:id
