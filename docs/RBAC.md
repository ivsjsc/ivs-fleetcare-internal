# RBAC (Role-Based Access Control)

## Roles

### OWNER
- Full system access
- Can manage organizations, users, vehicles, and all operations
- Can view and modify all data
- Can manage system settings

### OPERATIONS_MANAGER
- Manage dispatch orders and operations
- View and manage vehicles and drivers
- View GPS tracking data
- Manage expenses and maintenance records
- Cannot manage system-level settings or organizations

### YARD_WAREHOUSE_MANAGER
- Manage yard and warehouse operations
- View vehicle locations within yard/warehouse
- Manage dispatch orders related to yard operations
- View driver assignments

### DRIVER
- View assigned dispatch orders
- Update order status and location
- View personal vehicle assignments
- Submit expense reports
- Cannot access management functions

### EXPENSE_STAFF
- Manage expense records
- Process expense approvals
- View expense reports
- Limited access to other modules

### MAINTENANCE_STAFF
- Manage maintenance records
- Schedule maintenance tasks
- View vehicle maintenance history
- Update maintenance status
- Limited access to other modules

### DATA_ENTRY
- Enter and update basic data
- Limited to specific data entry tasks
- Cannot access sensitive operations or settings
