# User Roles and Permissions

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [App.js](file://frontend/src/App.js)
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
10. [Appendices](#appendices)

## Introduction
This document explains the H1MS2 user roles and permissions system, focusing on Admin, Doctor, Pharmacist, Accountant, and Receptionist roles. It covers role definitions, responsibilities, access levels, authentication-based assignment, session management, dynamic routing, and security considerations for healthcare data protection. It also provides guidance for adding new roles safely and consistently across frontend and backend layers.

## Project Structure
H1MS2 is a full-stack application with:
- Backend (Python): API endpoints, database interactions, and service utilities.
- Frontend (React): Authentication context, role-aware dashboards, layout components, and routing.

```mermaid
graph TB
subgraph "Frontend"
App["App.js"]
AuthCtx["AuthContext.js"]
Login["LoginPage.js"]
Sidebar["Sidebar.js"]
Header["Header.js"]
DashAdmin["AdminDashboard.js"]
DashDoctor["DoctorDashboard.js"]
DashPharma["PharmacistDashboard.js"]
DashAcc["AccountantDashboard.js"]
DashRec["ReceptionistDashboard.js"]
end
subgraph "Backend"
Main["main.py"]
DB["database.py"]
end
App --> AuthCtx
Login --> AuthCtx
AuthCtx --> Sidebar
AuthCtx --> DashAdmin
AuthCtx --> DashDoctor
AuthCtx --> DashPharma
AuthCtx --> DashAcc
AuthCtx --> DashRec
AuthCtx --> Main
Main --> DB
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Core Components
- Role Definitions and Responsibilities
  - Admin: Full system access; manages users, configurations, reports, and audit logs.
  - Doctor: Patient records, clinical notes, prescriptions, and appointments.
  - Pharmacist: Inventory, dispensing, medication verification, and billing support.
  - Accountant: Billing, invoicing, payments, financial reports, and reconciliation.
  - Receptionist: Scheduling, patient registration, check-in/out, and basic records view.

- Role-Based Access Control (RBAC) Implementation
  - Backend enforces permissions via API endpoints and middleware guards.
  - Frontend uses an authentication context to store user roles and conditionally render routes and UI elements.
  - Session management persists authenticated state and role claims securely.

- Permission Matrix (Conceptual)
  - Admin: All modules (Users, Patients, Prescriptions, Inventory, Billing, Reports, Audit).
  - Doctor: Patients, Clinical Notes, Prescriptions, Appointments.
  - Pharmacist: Inventory, Dispensing, Medication Verification, Billing Support.
  - Accountant: Billing, Invoicing, Payments, Financial Reports.
  - Receptionist: Scheduling, Registration, Check-in/out, Basic Records View.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The RBAC flow spans authentication, session handling, and route rendering:

```mermaid
sequenceDiagram
participant U as "User"
participant F as "Frontend (AuthContext)"
participant L as "LoginPage"
participant B as "Backend (main.py)"
participant D as "Database (database.py)"
U->>L : Enter credentials
L->>F : Submit login form
F->>B : POST /auth/login {email, password}
B->>D : Validate credentials and fetch role
D-->>B : User record with role claim
B-->>F : JWT/session token + role payload
F->>F : Store token and role in context
F->>F : Compute allowed routes and features
F-->>U : Redirect to role-specific dashboard
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Authentication and Role Assignment
- LoginPage handles credential submission and delegates to AuthContext.
- AuthContext manages login requests, token storage, role extraction, and permission computation.
- Backend validates credentials, assigns roles from the database, and returns secure tokens.

```mermaid
flowchart TD
Start(["Login Initiated"]) --> Collect["Collect email/password"]
Collect --> Validate["Validate inputs"]
Validate --> Request["Send auth request to backend"]
Request --> Response{"Auth success?"}
Response --> |No| Error["Show error message"]
Response --> |Yes| Store["Store token and role"]
Store --> Compute["Compute permissions and allowed routes"]
Compute --> Route["Redirect to role dashboard"]
Error --> End(["End"])
Route --> End
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)

### Dynamic Dashboard Routing by Role
- Each role has a dedicated dashboard component.
- AuthContext determines the target dashboard based on the stored role.
- Layout components (Sidebar, Header) adapt visibility and actions according to permissions.

```mermaid
classDiagram
class AuthContext {
+user
+role
+login(credentials)
+logout()
+isAllowed(action)
+getAllowedRoutes()
}
class LoginPage {
+handleSubmit()
}
class AdminDashboard
class DoctorDashboard
class PharmacistDashboard
class AccountantDashboard
class ReceptionistDashboard
AuthContext --> AdminDashboard : "route if role=Admin"
AuthContext --> DoctorDashboard : "route if role=Doctor"
AuthContext --> PharmacistDashboard : "route if role=Pharmacist"
AuthContext --> AccountantDashboard : "route if role=Accountant"
AuthContext --> ReceptionistDashboard : "route if role=Receptionist"
LoginPage --> AuthContext : "uses for login"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

### Role-Specific Features and UI Guards
- Sidebar and Header adjust visible menu items and actions based on role permissions.
- Dashboards expose only the features relevant to each role’s responsibilities.

```mermaid
flowchart TD
A["User loads app"] --> B["Load AuthContext"]
B --> C{"Has valid role?"}
C --> |No| D["Redirect to login"]
C --> |Yes| E["Render Sidebar/Header with role filters"]
E --> F["Render role-specific dashboard"]
D --> G["Authenticate and retry"]
G --> C
```

**Diagram sources**
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Backend Authorization and Data Protection
- API endpoints enforce role checks before processing sensitive operations.
- Database layer ensures minimal privilege access and auditable changes.
- Security best practices include input validation, parameterized queries, and least-privilege roles.

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant BE as "Backend (main.py)"
participant DB as "Database (database.py)"
FE->>BE : GET /patients/{id}
BE->>BE : Verify token and role
alt Role allows read
BE->>DB : Query patient record
DB-->>BE : Record
BE-->>FE : Patient data
else Role not allowed
BE-->>FE : 403 Forbidden
end
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Dependency Analysis
Roles influence both frontend routing and backend authorization. The following diagram shows how components depend on the authentication context and backend services.

```mermaid
graph LR
App["App.js"] --> AuthCtx["AuthContext.js"]
Login["LoginPage.js"] --> AuthCtx
Sidebar["Sidebar.js"] --> AuthCtx
Header["Header.js"] --> AuthCtx
DashAdmin["AdminDashboard.js"] --> AuthCtx
DashDoctor["DoctorDashboard.js"] --> AuthCtx
DashPharma["PharmacistDashboard.js"] --> AuthCtx
DashAcc["AccountantDashboard.js"] --> AuthCtx
DashRec["ReceptionistDashboard.js"] --> AuthCtx
AuthCtx --> Main["main.py"]
Main --> DB["database.py"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Minimize re-renders by memoizing permission checks and computed routes in the authentication context.
- Cache role-specific configuration where appropriate to reduce repeated computations.
- Use efficient backend queries with proper indexing for role-based filtering.
- Avoid exposing unnecessary data in responses; apply field-level filtering based on roles.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Authentication failures:
  - Verify credentials and ensure backend returns consistent role payloads.
  - Confirm token storage and retrieval logic in the authentication context.
- Unauthorized access:
  - Check that backend endpoints enforce role checks and return appropriate status codes.
  - Ensure frontend guards prevent navigation to restricted routes.
- Session issues:
  - Validate token expiration handling and refresh strategies.
  - Inspect storage mechanisms for persistence and security.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [main.py](file://backend/main.py)

## Conclusion
H1MS2 implements a robust RBAC system that aligns frontend routing and backend authorization with user roles. By centralizing role management in the authentication context and enforcing permissions at both UI and API layers, the system ensures secure, role-appropriate access to healthcare data. Following the best practices outlined here will help maintain consistency, security, and scalability as new roles and features are added.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Adding a New Role: Best Practices
- Define the role clearly with responsibilities and scope.
- Update backend:
  - Add role validation and endpoint guards.
  - Ensure database queries respect least privilege.
- Update frontend:
  - Extend the authentication context to recognize the new role.
  - Add role-specific dashboard and route.
  - Adjust Sidebar and Header visibility rules.
- Test thoroughly:
  - Verify authentication, session handling, and route redirection.
  - Confirm API authorization and data exposure limits.
  - Perform security reviews and penetration testing for critical flows.

[No sources needed since this section provides general guidance]