# Dashboard APIs

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document provides API documentation for dashboard-specific endpoints across different user roles: Admin, Doctor, Pharmacist, Accountant, and Receptionist. It covers role-based data retrieval, statistics aggregation, and dashboard widget data. The backend is implemented in Python using a web framework, while the frontend uses React with service modules to call the APIs.

## Project Structure
The project consists of a backend directory containing Python files for API logic and database interactions, and a frontend directory with React components for each role’s dashboard.

```mermaid
graph TB
subgraph "Backend"
main_py["main.py"]
database_py["database.py"]
end
subgraph "Frontend"
api_js["api.js"]
admin_dash["AdminDashboard.js"]
doctor_dash["DoctorDashboard.js"]
pharmacist_dash["PharmacistDashboard.js"]
accountant_dash["AccountantDashboard.js"]
receptionist_dash["ReceptionistDashboard.js"]
end
admin_dash --> api_js
doctor_dash --> api_js
pharmacist_dash --> api_js
accountant_dash --> api_js
receptionist_dash --> api_js
api_js --> main_py
main_py --> database_py
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

## Core Components
- Backend API endpoints are defined in the main Python file, handling HTTP requests and returning JSON responses.
- Database interactions are abstracted through a dedicated module that manages connections and queries.
- Frontend services encapsulate API calls, providing a clean interface for dashboard components.
- Each dashboard component fetches role-specific data upon initialization and renders widgets accordingly.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

## Architecture Overview
The system follows a client-server architecture where React dashboards communicate with Python-based REST APIs. Data flows from the database through the backend to the frontend, which then displays role-specific information.

```mermaid
sequenceDiagram
participant User as "User"
participant Dashboard as "Role Dashboard Component"
participant Service as "API Service"
participant Backend as "Python API"
participant DB as "Database"
User->>Dashboard : Open Dashboard
Dashboard->>Service : Fetch Role Data
Service->>Backend : HTTP GET /api/dashboard/{role}
Backend->>DB : Query Role-Specific Data
DB-->>Backend : Return Data
Backend-->>Service : JSON Response
Service-->>Dashboard : Processed Data
Dashboard-->>User : Render Widgets
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

## Detailed Component Analysis

### Admin Dashboard API
The admin dashboard provides comprehensive system statistics and user management data.

#### Endpoints
- **GET** `/api/dashboard/admin` - Retrieves administrative statistics and system overview data

#### Request Schema
No request body required. Authentication token should be included in headers.

#### Response Schema
```json
{
  "total_users": number,
  "active_appointments": number,
  "revenue_today": number,
  "system_status": string,
  "recent_activities": array,
  "user_roles_distribution": object
}
```

#### Example Usage
```javascript
// Frontend implementation example
const fetchAdminData = async () => {
  const response = await api.get('/dashboard/admin');
  return response.data;
};
```

**Section sources**
- [main.py](file://backend/main.py)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Doctor Dashboard API
The doctor dashboard focuses on patient appointments, medical records, and daily schedules.

#### Endpoints
- **GET** `/api/dashboard/doctor` - Retrieves doctor-specific appointment and patient data
- **GET** `/api/dashboard/doctor/appointments` - Gets today's scheduled appointments
- **POST** `/api/dashboard/doctor/notes` - Updates patient consultation notes

#### Request Schema
For POST requests:
```json
{
  "patient_id": string,
  "consultation_notes": string,
  "diagnosis": string,
  "prescription": string
}
```

#### Response Schema
```json
{
  "appointments": array,
  "pending_patients": array,
  "today_stats": object,
  "recent_consultations": array
}
```

**Section sources**
- [main.py](file://backend/main.py)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Pharmacist Dashboard API
The pharmacist dashboard manages medication inventory, prescriptions, and dispensing operations.

#### Endpoints
- **GET** `/api/dashboard/pharmacist` - Retrieves pharmacy overview and inventory status
- **GET** `/api/dashboard/pharmacist/prescriptions` - Lists pending prescriptions
- **PUT** `/api/dashboard/pharmacist/dispense` - Marks prescription as dispensed

#### Request Schema
For PUT requests:
```json
{
  "prescription_id": string,
  "quantity": number,
  "dispensed_by": string
}
```

#### Response Schema
```json
{
  "inventory_summary": object,
  "pending_prescriptions": array,
  "low_stock_alerts": array,
  "daily_dispensing_stats": object
}
```

**Section sources**
- [main.py](file://backend/main.py)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Accountant Dashboard API
The accountant dashboard provides financial reports, billing information, and revenue analytics.

#### Endpoints
- **GET** `/api/dashboard/accountant` - Retrieves financial overview and key metrics
- **GET** `/api/dashboard/accountant/reports` - Generates financial reports
- **GET** `/api/dashboard/accountant/billing` - Lists billing transactions

#### Request Schema
Optional query parameters for filtering:
```json
{
  "date_range": {
    "start_date": string,
    "end_date": string
  },
  "report_type": string
}
```

#### Response Schema
```json
{
  "total_revenue": number,
  "pending_payments": number,
  "monthly_trends": array,
  "billing_summary": object,
  "expense_categories": array
}
```

**Section sources**
- [main.py](file://backend/main.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Receptionist Dashboard API
The receptionist dashboard handles patient registration, appointment scheduling, and front desk operations.

#### Endpoints
- **GET** `/api/dashboard/receptionist` - Retrieves front desk overview and queue status
- **POST** `/api/dashboard/receptionist/register` - Registers new patients
- **POST** `/api/dashboard/receptionist/schedule` - Schedules appointments

#### Request Schema
For POST requests:
```json
{
  "patient_name": string,
  "contact_number": string,
  "email": string,
  "appointment_date": string,
  "doctor_id": string
}
```

#### Response Schema
```json
{
  "queue_status": object,
  "today_appointments": array,
  "new_registrations": number,
  "waiting_time_avg": number
}
```

**Section sources**
- [main.py](file://backend/main.py)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
The dashboard system has clear separation between frontend components and backend services, with well-defined API contracts.

```mermaid
graph TD
subgraph "Frontend Dependencies"
admin_comp["AdminDashboard.js"]
doctor_comp["DoctorDashboard.js"]
pharmacist_comp["PharmacistDashboard.js"]
accountant_comp["AccountantDashboard.js"]
receptionist_comp["ReceptionistDashboard.js"]
api_service["api.js"]
end
subgraph "Backend Dependencies"
main_api["main.py"]
db_module["database.py"]
end
admin_comp --> api_service
doctor_comp --> api_service
pharmacist_comp --> api_service
accountant_comp --> api_service
receptionist_comp --> api_service
api_service --> main_api
main_api --> db_module
```

**Diagram sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Implement caching for frequently accessed dashboard statistics to reduce database load
- Use pagination for large datasets like appointment lists and billing records
- Optimize database queries with proper indexing on commonly filtered fields
- Implement lazy loading for dashboard widgets to improve initial page load time
- Consider WebSocket connections for real-time updates in busy dashboards

## Troubleshooting Guide
Common issues and their solutions:

### Authentication Errors
- Ensure valid JWT tokens are included in request headers
- Check token expiration and implement automatic refresh mechanisms
- Verify role-based permissions are correctly configured

### Data Loading Issues
- Implement proper error handling for failed API requests
- Add loading states and retry mechanisms for network failures
- Validate response data structure before rendering

### Performance Problems
- Monitor API response times and optimize slow queries
- Implement request debouncing for frequent API calls
- Use browser caching for static dashboard configurations

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
The dashboard API system provides comprehensive role-based functionality for healthcare management. Each dashboard endpoint is designed to deliver relevant data efficiently while maintaining security through role-based access control. The modular architecture allows for easy maintenance and scalability as the system grows.