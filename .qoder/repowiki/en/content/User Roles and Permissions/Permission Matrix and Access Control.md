# Permission Matrix and Access Control

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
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
This document defines the permission matrix and access control model for H1MS2 across roles, API endpoints, database tables, and file operations. It explains how permissions are enforced at both frontend and backend layers, including conditional checks based on data ownership and departmental restrictions. The goal is to provide a clear, actionable reference for developers and administrators to understand and extend role-based access control (RBAC) consistently throughout the system.

## Project Structure
H1MS2 consists of a Python backend and a React frontend:
- Backend: FastAPI application with database integration and service modules.
- Frontend: React app with role-based dashboards, authentication context, and API client utilities.

```mermaid
graph TB
subgraph "Frontend"
FE_App["App.js"]
FE_Auth["AuthContext.js"]
FE_API["services/api.js"]
FE_Admin["pages/AdminDashboard.js"]
FE_Doctor["pages/DoctorDashboard.js"]
FE_Accountant["pages/AccountantDashboard.js"]
FE_Pharmacist["pages/PharmacistDashboard.js"]
FE_Receptionist["pages/ReceptionistDashboard.js"]
FE_Patient["pages/UnifiedPatientProfile.js"]
FE_Header["components/layout/Header.js"]
FE_Sidebar["components/layout/Sidebar.js"]
end
subgraph "Backend"
BE_Main["main.py"]
BE_DB["database.py"]
BE_Services["services/*"]
end
FE_App --> FE_Auth
FE_App --> FE_API
FE_Admin --> FE_API
FE_Doctor --> FE_API
FE_Accountant --> FE_API
FE_Pharmacist --> FE_API
FE_Receptionist --> FE_API
FE_Patient --> FE_API
FE_Header --> FE_Auth
FE_Sidebar --> FE_Auth
FE_API --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_Services
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- Authentication Context (Frontend): Manages user session, role, and token storage; guards route rendering and menu visibility.
- API Client (Frontend): Attaches authorization headers, handles errors, and routes requests by feature area.
- Backend Main (FastAPI): Defines endpoints, applies middleware for authentication and authorization, and enforces RBAC policies.
- Database Layer: Provides typed queries and transaction boundaries; supports row-level filters for ownership and department scoping.
- Role Dashboards: UI surfaces that render features conditionally based on role and permissions.

Key responsibilities:
- Enforce role-based visibility and actions on the frontend.
- Validate tokens and roles on the backend before processing requests.
- Apply data-scoped filters (ownership, department) when querying or mutating records.
- Centralize error responses for unauthorized or forbidden scenarios.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The access control architecture follows a layered approach:
- Frontend: Role-aware UI components hide or disable features based on the authenticated user’s role and permissions.
- API Gateway: Backend middleware validates JWT/session and resolves the current user and role.
- Policy Engine: Centralized authorization logic evaluates endpoint-level permissions and data-scoped rules.
- Data Layer: Queries enforce row-level security via ownership and department filters.

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "Frontend App"
participant AuthC as "AuthContext"
participant API as "API Client"
participant BE as "Backend (FastAPI)"
participant DB as "Database"
User->>FE : Login
FE->>AuthC : Store credentials/token and role
User->>FE : Navigate to protected page
FE->>AuthC : Check role/permissions
AuthC-->>FE : Allow/Deny UI rendering
User->>API : Request resource (e.g., GET /patients)
API->>BE : POST/GET with Authorization header
BE->>BE : Validate token and resolve role
BE->>BE : Evaluate policy (role + scope)
BE->>DB : Execute query with ownership/department filters
DB-->>BE : Return scoped results
BE-->>API : JSON response
API-->>FE : Render data if permitted
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Roles and Permission Matrix
Roles:
- Admin: Full system access, configuration, user management, audit logs.
- Doctor: Clinical access to patients, appointments, prescriptions; limited billing.
- Pharmacist: Prescription fulfillment, inventory, dispensing records.
- Receptionist: Scheduling, patient registration, basic billing.
- Accountant: Billing, invoicing, financial reports; no clinical data.

Permission Matrix (CRUD by domain):
- Patients
  - Admin: Create, Read, Update, Delete
  - Doctor: Read, Create, Update (clinical notes), Delete (restricted)
  - Pharmacist: Read (limited fields)
  - Receptionist: Create, Read, Update (demographics), Delete (restricted)
  - Accountant: Read (no PII)
- Appointments
  - Admin: Create, Read, Update, Delete
  - Doctor: Read own schedule, Create/Update own slots, Delete own
  - Pharmacist: Read (appointment details relevant to dispensing)
  - Receptionist: Create, Read, Update, Delete (full scheduling)
  - Accountant: Read (billing linkage only)
- Prescriptions
  - Admin: Create, Read, Update, Delete
  - Doctor: Create, Read, Update, Delete (own prescriptions)
  - Pharmacist: Read, Update (fulfillment status), Delete (restricted)
  - Receptionist: Read (for billing)
  - Accountant: Read (billing linkage)
- Billing
  - Admin: Create, Read, Update, Delete
  - Doctor: Read (own encounters), Create (charges)
  - Pharmacist: Read (prescription charges), Update (dispensing adjustments)
  - Receptionist: Create, Read, Update, Delete (invoices)
  - Accountant: Create, Read, Update, Delete (full billing)
- System Administration
  - Admin: Full access
  - Others: No access

Conditional Permissions:
- Ownership: Doctors can modify only their own prescriptions/appointments unless explicitly granted.
- Departmental Restrictions: Users can access records within their department; cross-department requires elevated role.
- Data Minimization: Non-clinical roles receive filtered views (no sensitive fields).

How it is enforced:
- Frontend: Conditional rendering and disabled actions based on role and permissions.
- Backend: Middleware validates role; policy layer checks ownership and department; database queries apply row-level filters.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### API Endpoint Access Control
General rules:
- All endpoints require authentication; unauthenticated requests return 401.
- Unauthorized role attempts return 403 with minimal details.
- Endpoints validate request payloads and enforce business rules.

Representative endpoints and permissions:
- Patients
  - GET /patients: All authenticated roles (filtered view per role)
  - POST /patients: Admin, Receptionist, Doctor (with constraints)
  - PUT /patients/{id}: Admin, Receptionist (demographics), Doctor (clinical fields)
  - DELETE /patients/{id}: Admin only
- Appointments
  - GET /appointments: All authenticated roles (scoped)
  - POST /appointments: Admin, Receptionist, Doctor (own slots)
  - PUT /appointments/{id}: Admin, Receptionist, Doctor (own)
  - DELETE /appointments/{id}: Admin, Receptionist
- Prescriptions
  - GET /prescriptions: All authenticated roles (filtered)
  - POST /prescriptions: Doctor
  - PUT /prescriptions/{id}: Doctor (edit), Pharmacist (fulfillment updates)
  - DELETE /prescriptions/{id}: Doctor, Admin
- Billing
  - GET /billing: All authenticated roles (filtered)
  - POST /billing: Admin, Receptionist, Accountant, Doctor (charges)
  - PUT /billing/{id}: Admin, Receptionist, Accountant, Pharmacist (adjustments)
  - DELETE /billing/{id}: Admin, Accountant
- System Administration
  - GET /admin/users, POST /admin/users, PUT /admin/users/{id}, DELETE /admin/users/{id}: Admin only

Ownership and department enforcement:
- Doctor endpoints filter by doctor_id ownership.
- Department-scoped endpoints add department_id filters.
- Cross-department access requires Admin or explicit delegation.

Error handling:
- 401: Missing or invalid token.
- 403: Insufficient role or failed ownership/department check.
- 404: Resource not found.
- 422: Validation errors.
- 500: Unexpected server errors.

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

### Database Table Permissions
Core tables and access patterns:
- patients: Demographics, contact, insurance; restricted fields hidden from non-clinical roles.
- appointments: Schedule metadata, provider assignment, department.
- prescriptions: Medication details, prescriber, pharmacy fulfillment status.
- billing: Invoices, line items, payments, adjustments.
- users: Role, department, ownership relationships.
- audit_logs: Immutable records of critical actions.

Row-level security:
- Ownership filters: WHERE owner_id = current_user.id for doctors/pharmacists where applicable.
- Department filters: WHERE department_id IN (current_user.departments) for team-scoped resources.
- Field-level filtering: Non-clinical roles receive projections without sensitive fields.

Transaction boundaries:
- Write operations wrap related mutations in transactions to ensure consistency.
- Audit logging occurs post-commit to avoid partial state leakage.

**Section sources**
- [database.py](file://backend/database.py)

### File Operation Rights
File categories:
- Patient documents (PDFs, images): Upload, view, download, delete.
- Reports (PDF generation): Generate, download.
- Logs and exports: Export CSV/PDF, archive.

Permissions:
- Admin: Full file operations across all directories.
- Doctor: Upload/view own patient docs; generate reports for own patients.
- Pharmacist: View prescription-related files; upload dispensing notes.
- Receptionist: Upload patient intake forms; view billing attachments.
- Accountant: View/export billing documents; no clinical files.

Enforcement:
- Backend validates role and ownership before serving or modifying files.
- Path traversal protection and MIME validation applied.
- Audit logs record file access and modifications.

**Section sources**
- [main.py](file://backend/main.py)

### Frontend Enforcement
- AuthContext manages role and token; guards route access and renders menus accordingly.
- Dashboard pages conditionally show sections based on role permissions.
- API client attaches Authorization headers and handles 401/403 responses gracefully.

UI behavior:
- Hidden/Disabled controls for disallowed actions.
- Redirect to login on expired tokens.
- Error banners for insufficient permissions.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Backend Enforcement
- Middleware validates JWT/session and resolves user identity and role.
- Policy decorators/enrichers evaluate endpoint-specific permissions and data scope.
- Database layer applies ownership and department filters automatically for scoped queries.
- Centralized error mapping returns consistent HTTP codes and messages.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Conditional Permissions Flow
```mermaid
flowchart TD
Start(["Request Received"]) --> ValidateToken["Validate Token and Resolve User"]
ValidateToken --> CheckRole{"Has Required Role?"}
CheckRole --> |No| Deny403["Return 403 Forbidden"]
CheckRole --> |Yes| CheckOwnership{"Ownership/Department Match?"}
CheckOwnership --> |No| Deny403
CheckOwnership --> |Yes| ApplyFilters["Apply Row-Level Filters"]
ApplyFilters --> ExecuteQuery["Execute Query/Mutation"]
ExecuteQuery --> Success["Return Result"]
Deny403 --> End(["End"])
Success --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Dependency Analysis
Frontend dependencies:
- AuthContext depends on secure storage and token refresh logic.
- API client depends on environment configuration and error handling.
- Dashboards depend on AuthContext for role-based rendering.

Backend dependencies:
- main.py depends on database layer for persistence and services for specialized tasks.
- Policies depend on user context and role definitions.
- Database layer depends on connection pooling and transaction management.

```mermaid
graph TB
FE_Auth["AuthContext.js"] --> FE_API["api.js"]
FE_Dashboards["Dashboards"] --> FE_Auth
FE_API --> BE_Main["main.py"]
BE_Main --> BE_DB["database.py"]
BE_Main --> BE_Services["services/*"]
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Minimize frontend re-renders by memoizing permission checks and caching role data.
- Use efficient database projections to reduce payload size for non-clinical roles.
- Cache read-heavy endpoints with short TTLs where appropriate.
- Avoid N+1 queries by batching and using eager loading for related entities.
- Implement pagination and field filtering to limit data transfer.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- 401 Unauthorized: Ensure token is present and valid; handle token refresh flows.
- 403 Forbidden: Verify role assignments and ownership/department filters; check policy configurations.
- 404 Not Found: Confirm resource IDs and scoping; ensure correct endpoint paths.
- 422 Validation Errors: Inspect request payloads against schema requirements.
- 500 Server Errors: Review backend logs and database connectivity.

Debugging tips:
- Log request IDs and user context for traceability.
- Enable verbose error responses in development environments.
- Use browser dev tools to inspect network requests and headers.

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2 implements a robust, multi-layered access control model combining role-based permissions, ownership checks, and departmental scoping. Frontend guards ensure a safe user experience, while backend policies and database filters enforce strict data security. By following the permission matrix and enforcement guidelines outlined here, teams can confidently extend roles, endpoints, and data scopes while maintaining consistency and security.

[No sources needed since this section summarizes without analyzing specific files]