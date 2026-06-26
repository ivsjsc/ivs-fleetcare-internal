# Project Brief: FleetCare Internal Operations System

## 1. Project Overview

FleetCare Internal is a professional B2B SaaS platform designed for internal logistics and fleet operations management. It serves companies managing their own fleets of vehicles, drivers, warehouses, yards, construction sites, and delivery locations.

The system provides real-time visibility into fleet operations, dispatch workflows, GPS tracking, maintenance tracking, and operating expense management.

Core focus:

* Internal operations management
* Vehicle and driver visibility
* Dispatch order control
* GPS-based operational tracking
* Maintenance alerts
* Expense recording
* Simple and reliable interface for non-technical staff

This system is not a public transport booking app, not a marketplace, not an ecommerce platform, not an online payment system, not a tax system, and not an ERP.

## 2. Product Scope

FleetCare Internal includes:

* Vehicle management
* Driver management
* Location management
* Dispatch order management
* Realtime vehicle map
* Driver mobile/PWA app
* GPS tracking
* Expense management
* Maintenance management
* Basic operational reports
* Role-based access control

Excluded scope:

* Public customer booking
* Customer mobile app
* Marketplace
* Ecommerce
* Online payment
* Tax management
* Complex accounting
* ERP
* Chat-heavy customer service

## 3. Target Users and Roles

### 3.1 Web Admin Users

#### Business Owner

The Business Owner needs a high-level overview of the company's fleet, operations, costs, and vehicle health.

Main needs:

* View fleet status
* View active dispatch orders
* Monitor expenses
* Monitor maintenance alerts
* View reports
* Manage users and permissions

#### Operations Manager

The Operations Manager handles day-to-day dispatch and vehicle operations.

Main needs:

* Create dispatch orders
* Assign vehicles and drivers
* Monitor vehicle map
* Track ongoing trips
* Check driver status
* Review operational reports

#### Yard & Warehouse Manager

The Yard & Warehouse Manager monitors vehicles arriving and leaving assigned locations.

Main needs:

* View related dispatch orders
* Confirm vehicle arrivals/departures
* Monitor loading/unloading status
* Add operational notes

#### Maintenance Staff

Maintenance Staff monitors vehicle health and maintenance records.

Main needs:

* View vehicle maintenance status
* Add repair records
* Track registration and insurance expiry
* Track oil changes, tire changes, and scheduled maintenance

#### Expense Staff

Expense Staff manages fuel logs, tolls, allowances, and operating costs.

Main needs:

* Add expenses
* Review driver-submitted expenses
* Filter expenses by vehicle, driver, trip, and period
* View cost reports

### 3.2 Mobile App User

#### Driver

The Driver uses the mobile/PWA app to manage assigned trips and report updates.

Main needs:

* View assigned vehicle
* View current dispatch order
* Accept trip
* Update trip status
* Share GPS location from phone
* Submit expenses
* Upload receipt photo
* Report issues
* View personal trip history

## 4. Plans

### 4.1 Basic Plan

The Basic plan includes all internal fleet management functions.

GPS tracking source:

* Driver mobile phone

Features:

* Vehicle management
* Driver management
* Location management
* Dispatch orders
* Vehicle map
* Driver PWA
* GPS from driver phone
* Expenses
* Maintenance
* Reports
* RBAC

### 4.2 Pro Plan

The Pro plan includes everything in Basic, plus GPS device tracking.

GPS tracking source:

* Vehicle-mounted GPS device

Additional features:

* GPS source shown as Driver Phone or Vehicle GPS Device
* Signal status monitoring
* More reliable route history
* Vehicle tracking independent from driver phone

Signal statuses:

* ONLINE
* DELAYED
* LOST_SIGNAL
* NO_DATA

Do not add additional business modules to Pro beyond vehicle-mounted GPS support.

## 5. Key Modules

### 5.1 Fleet & Driver Management

Vehicle profiles should include:

* Vehicle code
* License plate
* Vehicle type
* Fuel information
* Assigned driver
* Current status
* GPS source
* Signal status
* Maintenance status
* Documentation status

Driver profiles should include:

* Full name
* Phone number
* License information
* Assigned vehicle
* Status
* Assignment history
* Trip history

### 5.2 Location Management

Locations include:

* Warehouses
* Yards
* Construction sites
* Pickup points
* Drop-off points
* Farms
* Factories
* Other operational sites

Location fields:

* Name
* Type
* Address
* Coordinates
* Contact person
* Contact phone
* Notes

### 5.3 Realtime Vehicle Tracking

The map should show:

* Vehicle markers
* Short vehicle code, such as V001 or 60C45
* Vehicle status color
* Current driver
* Current dispatch order
* Speed
* Last updated time
* GPS source
* Signal status

Vehicle statuses:

* AVAILABLE
* IN_TRIP
* LOADING
* MAINTENANCE
* LOST_SIGNAL

### 5.4 Dispatch Order Workflow

Dispatch order status flow:

DRAFT → ASSIGNED → DRIVER_ACCEPTED → ARRIVED_PICKUP → LOADED → IN_TRANSIT → ARRIVED_DROPOFF → COMPLETED

Additional terminal status:

* CANCELLED

Dispatch order fields:

* Dispatch order code
* Cargo or work description
* Pickup location
* Dropoff location
* Assigned vehicle
* Assigned driver
* Scheduled start time
* Current status
* Internal notes

### 5.5 Driver Mobile App

Driver mobile screens:

* Driver Login
* Driver Home
* Current Trip
* Trip Detail
* Navigation Map
* Update Trip Status
* Submit Expense
* Report Issue
* Trip History
* Driver Profile

Driver app design principles:

* Mobile-first
* Large buttons
* Minimal text
* High contrast
* Vietnamese labels
* Suitable for outdoor use

### 5.6 Expense Management

Expense categories:

* Fuel
* Toll fee
* Loading/unloading
* Parking
* Driver allowance
* Repair
* Maintenance
* Other

Expense period options:

* Per trip
* Per day
* Per week
* Per month
* One-time

Expense can be linked to:

* Vehicle
* Driver
* Dispatch order

Driver can submit expense from mobile app with receipt photo.

### 5.7 Maintenance Management

Maintenance features:

* Registration expiry alerts
* Insurance expiry alerts
* Oil change tracking
* Tire replacement tracking
* Repair records
* Maintenance cost
* Next due date
* Vehicle maintenance history

### 5.8 Reports

Basic operational reports:

* Dispatch orders by day/month
* Vehicle usage
* Driver activity
* Expenses by vehicle
* Expenses by trip
* Maintenance costs
* Vehicles with upcoming maintenance alerts

Do not build complex accounting or tax reports.

## 6. Design Principles

Visual style:

* Professional B2B SaaS
* Navy/slate/white palette
* High-contrast status accents
* Clean dashboard
* Data-dense but readable tables
* Simple forms

Language:

* 100% Vietnamese interface labels

Admin web:

* Desktop-first
* Sidebar navigation
* Operational dashboard layout

Driver app:

* Mobile-first
* Bottom navigation
* Large action buttons
* Minimal text entry

## 7. Security and Permissions

The system must use role-based access control.

Required roles:

* OWNER
* OPERATIONS_MANAGER
* YARD_WAREHOUSE_MANAGER
* DRIVER
* DATA_ENTRY
* EXPENSE_STAFF
* MAINTENANCE_STAFF

Each role should only access the screens and actions required for their job.

## 8. Technical Direction

Preferred stack:

* Admin Web: Next.js + TypeScript + Tailwind CSS
* Driver App: PWA + TypeScript + Tailwind CSS
* API: NestJS + TypeScript
* Database: PostgreSQL + Prisma
* Realtime GPS: WebSocket or Firebase Realtime Database
* Map: Google Maps or Mapbox
* Storage: Firebase Storage or S3-compatible storage

The Stitch export in docs/stitch-export/ is UI/UX reference only. Do not blindly copy prototype code into production files.

## 9. MVP Success Criteria

The MVP is successful when:

* Owner can log in and view operational dashboard
* Operations Manager can create dispatch orders
* Operations Manager can assign vehicle and driver
* Driver can view assigned trip on mobile
* Driver can update trip status
* Driver can submit GPS location from phone
* Admin can view vehicle location on map
* Expense can be submitted and reviewed
* Maintenance records can be created
* Basic and Pro GPS source types are supported in the data model
* RBAC limits access correctly by role
