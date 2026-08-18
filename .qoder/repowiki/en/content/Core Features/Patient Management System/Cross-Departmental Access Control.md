# Cross-Departmental Access Control

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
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
This document explains the cross-departmental access control system for patient management in H1MS2. It focuses on how different healthcare roles—doctors, pharmacists, and receptionists—access patient data based on permissions. The documentation covers role-based authorization logic, data visibility rules, authentication flows, security policies for sharing patient data across departments, audit trails for data access, breach detection strategies, and compliance considerations aligned with healthcare data protection standards.

## Project Structure
The system is split into a Python backend and a React frontend:
- Backend: API server, database integration, and services (e.g., PDF, WhatsApp).
- Frontend: Role-specific dashboards, unified patient profile, authentication context, and API client.

```mermaid
graph TB
subgraph "Frontend"
A["LoginPage.js"]
B["AuthContext.js"]
C["DoctorDashboard.js"]
D["PharmacistDashboard.js"]
E["ReceptionistDashboard.js"]
F["UnifiedPatientProfile.js"]
G["api.js"]
end
subgraph "Backend"
H["main.py"]
I["database.py"]
J["services/pdf_service.py"]
K["services/whatsapp_service.py"]
end
A --> B
C --> G
D --> G
E --> G
F --> G
G --> H
H --> I
H --> J
H --> K
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- Authentication Context (frontend): Manages user session state, role, and token handling to gate UI features and API calls.
- Login Page (frontend): Handles credential submission and redirects based on role after successful authentication.
- Role Dashboards (frontend): Doctor, Pharmacist, and Receptionist dashboards expose role-appropriate actions and views.
- Unified Patient Profile (frontend): Centralized view for patient data with role-aware controls.
- API Client (frontend): Encapsulates HTTP requests, attaches tokens, and handles responses/errors.
- Backend API (Python): Routes, middleware for authentication/authorization, and endpoints for patient data operations.
- Database Layer (Python): Data access abstraction, queries, and potential logging hooks.

Key responsibilities:
- Enforce role-based access at both UI and API layers.
- Ensure least privilege by limiting data fields visible per role.
- Log access events for auditability and compliance.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The access control architecture follows a layered approach:
- Frontend enforces UI-level permissions using role context.
- Backend validates tokens and applies role-based authorization before serving data.
- Database layer may include row/column-level filtering or application-side scoping.
- Audit logging captures access attempts and outcomes.

```mermaid
sequenceDiagram
participant User as "Healthcare User"
participant Login as "LoginPage.js"
participant AuthCtx as "AuthContext.js"
participant API as "api.js"
participant Server as "main.py"
participant DB as "database.py"
User->>Login : Enter credentials
Login->>API : POST /auth/login
API->>Server : Forward request
Server->>DB : Authenticate user
DB-->>Server : User record + role
Server-->>API : JWT/session token
API-->>AuthCtx : Store token + role
AuthCtx-->>User : Redirect to role dashboard
User->>API : GET /patients/{id}
API->>Server : Request with token
Server->>Server : Validate token + role policy
Server->>DB : Query patient data scoped by role
DB-->>Server : Patient data subset
Server-->>API : Response
API-->>User : Render profile with allowed fields
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Authentication Flow
- Credentials are submitted via the login page.
- The API authenticates and returns a token along with role metadata.
- The frontend stores the token and role in context, gating navigation and API calls.

```mermaid
flowchart TD
Start(["Start Login"]) --> Input["Enter username/password"]
Input --> Submit["Submit to /auth/login"]
Submit --> Validate{"Credentials valid?"}
Validate --> |No| Error["Show error message"]
Validate --> |Yes| Token["Receive token + role"]
Token --> Store["Store token and role in context"]
Store --> Redirect["Redirect to role dashboard"]
Error --> End(["End"])
Redirect --> End
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

### Role-Based Authorization Logic
- Roles: Doctor, Pharmacist, Receptionist.
- Authorization checks occur at:
  - UI level: hide/disable actions not permitted for the current role.
  - API level: validate role against resource access policy.
- Data visibility is enforced by returning only permitted fields and records.

Permission Matrix (conceptual mapping to code paths):
- Doctor: Full clinical view; can read/write diagnoses, prescriptions, notes.
- Pharmacist: Prescription-focused view; can read prescriptions and dispense-related fields.
- Receptionist: Administrative view; can read demographics and scheduling fields.

Implementation patterns:
- Middleware in backend verifies token and role before endpoint execution.
- Frontend guards use role context to conditionally render components.

**Section sources**
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

### Data Visibility Rules
- Field-level scoping: sensitive fields (e.g., diagnosis details) hidden from non-clinical roles.
- Record-level scoping: patients assigned to a department or doctor may be restricted.
- Query-time filtering: backend scopes results based on authenticated role and tenant/department context.

Example enforcement points:
- API response serializers filter fields by role.
- Database queries apply WHERE clauses for department ownership.

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Access Logging and Audit Trails
- All patient data access attempts should be logged with:
  - Timestamp, user ID, role, action type, resource ID, outcome (success/failure), IP address.
- Logs support:
  - Compliance reporting (HIPAA/GDPR).
  - Breach detection via anomaly analysis.
- Recommended storage: immutable audit table with retention policies.

Audit flow:
- API logs pre/post processing around protected endpoints.
- Frontend optional telemetry for UI interactions (non-sensitive).

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Security Policies for Cross-Department Sharing
- Principle of least privilege: users receive minimum necessary access.
- Department boundaries: restrict access to patients within the same department unless explicitly shared.
- Consent and purpose limitation: ensure data sharing aligns with consent and care purposes.
- Encryption in transit (TLS) and at rest for sensitive fields.
- Session management: short-lived tokens, refresh mechanisms, and secure storage.

Policy enforcement locations:
- Backend authorization middleware.
- Database query filters.
- Frontend UI guards.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Breach Detection and Incident Response
- Monitor for:
  - Unusual bulk reads/writes.
  - Access outside working hours.
  - Repeated failed attempts.
- Alerting thresholds and automated notifications.
- Forensic logging and evidence preservation.

Detection triggers:
- Rate limiting and anomaly scoring on access logs.
- Role mismatch attempts.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Dependency Analysis
Frontend dependencies:
- LoginPage depends on api.js for authentication.
- Dashboards depend on api.js and AuthContext for role-aware rendering.
- UnifiedPatientProfile depends on api.js for fetching scoped patient data.

Backend dependencies:
- main.py routes and middleware depend on database.py for data operations.
- Services (PDF, WhatsApp) are invoked conditionally based on workflows.

```mermaid
graph LR
LP["LoginPage.js"] --> AC["AuthContext.js"]
DD["DoctorDashboard.js"] --> API["api.js"]
PD["PharmacistDashboard.js"] --> API
RD["ReceptionistDashboard.js"] --> API
UPP["UnifiedPatientProfile.js"] --> API
API --> MP["main.py"]
MP --> DB["database.py"]
MP --> PS["pdf_service.py"]
MP --> WS["whatsapp_service.py"]
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Minimize payload size by field-scoping responses per role.
- Cache frequently accessed, non-sensitive data where appropriate.
- Use pagination and selective querying to reduce load.
- Avoid heavy computations in hot paths; offload to background jobs if needed.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Unauthorized access errors: verify token validity and role assignment; check middleware configuration.
- Missing fields in UI: confirm role-based field filtering and frontend guards.
- Slow patient profile loads: inspect query performance, add indexes, and enable caching for read-heavy endpoints.
- Audit gaps: ensure logging is enabled for all protected endpoints and that timestamps/timezones are consistent.

Checkpoints:
- Confirm TLS is enforced between frontend and backend.
- Validate session expiration and refresh behavior.
- Review logs for repeated failures or anomalies.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2 implements a robust cross-departmental access control system through layered authorization, role-based data visibility, and comprehensive audit logging. By enforcing least privilege, securing communications, and monitoring for anomalies, the system supports compliance with healthcare data protection standards while enabling efficient collaboration across departments. Continuous improvement in logging, alerting, and performance tuning will further strengthen security and usability.

[No sources needed since this section summarizes without analyzing specific files]