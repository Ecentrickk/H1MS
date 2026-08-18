# Medical Records Management

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Security and Compliance](#security-and-compliance)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains how medical records are managed within the patient system, focusing on storage and retrieval of medical histories, diagnoses, prescriptions, and treatment plans. It covers data models, versioning strategies for record updates, audit trails for modifications, API endpoints for CRUD operations, validation rules, integration points with clinical decision support systems (CDSS), security measures, and compliance considerations for healthcare regulations.

## Project Structure
The project is a full-stack application:
- Backend (Python): Provides REST APIs, database access, and auxiliary services such as PDF generation and WhatsApp notifications.
- Frontend (React): Provides role-based dashboards and patient profile views that interact with backend APIs.

```mermaid
graph TB
subgraph "Frontend"
FE_API["api.js"]
UPP["UnifiedPatientProfile.js"]
DD["DoctorDashboard.js"]
PD["PharmacistDashboard.js"]
RD["ReceptionistDashboard.js"]
AD["AdminDashboard.js"]
AC["AccountantDashboard.js"]
AUTH["AuthContext.js"]
end
subgraph "Backend"
MAIN["main.py"]
DB["database.py"]
PDF["services/pdf_service.py"]
WA["services/whatsapp_service.py"]
TEST["test_api.py"]
end
FE_API --> MAIN
UPP --> FE_API
DD --> FE_API
PD --> FE_API
RD --> FE_API
AD --> FE_API
AC --> FE_API
AUTH --> FE_API
MAIN --> DB
MAIN --> PDF
MAIN --> WA
TEST --> MAIN
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

## Core Components
- API Layer: Exposes endpoints for creating, updating, and retrieving medical records across roles (doctor, pharmacist, receptionist).
- Data Access Layer: Encapsulates database interactions for patients, encounters, diagnoses, prescriptions, and treatment plans.
- Services: Optional integrations for PDF report generation and WhatsApp notifications.
- Frontend Dashboards: Role-specific UIs to create and manage medical records and view unified patient profiles.

Key responsibilities:
- Validate incoming requests and enforce business rules.
- Persist records with versioning and audit metadata.
- Provide read endpoints for clinicians and administrative users.
- Support export and notification workflows.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The system follows a layered architecture:
- Presentation layer (React dashboards) calls the API service module.
- API layer routes requests to handlers and validates payloads.
- Data access layer performs queries and writes to the database.
- Auxiliary services handle PDF generation and messaging.

```mermaid
sequenceDiagram
participant UI as "Frontend Dashboard"
participant API as "API Service (api.js)"
participant Server as "Backend main.py"
participant DAL as "Database Layer (database.py)"
participant Svc as "Services (PDF/WhatsApp)"
UI->>API : "Create/Update/Read Medical Record"
API->>Server : "HTTP Request"
Server->>Server : "Validate & Authorize"
Server->>DAL : "Persist/Query Records"
DAL-->>Server : "Result / Acknowledgement"
Server-->>API : "Response"
API-->>UI : "Rendered Data / Confirmation"
Server->>Svc : "Optional : Generate PDF / Send Notification"
Svc-->>Server : "Status"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Medical Records Data Models
The system manages several core entities related to medical records:
- Patient: Demographics and identifiers.
- Encounter: Visit context linking patient, provider, and time.
- Diagnosis: Clinical condition codes and descriptions tied to an encounter.
- Prescription: Medication details, dosage, frequency, and prescriber.
- Treatment Plan: Ordered procedures or therapies linked to diagnosis and encounter.
- Audit Entry: Immutable log of changes including actor, timestamp, and diff summary.

These entities are persisted via the database layer and exposed through API endpoints. Versioning is achieved by maintaining separate versions or snapshots per update, enabling rollback and historical analysis.

```mermaid
erDiagram
PATIENT {
uuid id PK
string name
string dob
string gender
string phone
string email
timestamp created_at
timestamp updated_at
}
ENCOUNTER {
uuid id PK
uuid patient_id FK
uuid provider_id FK
datetime start_time
datetime end_time
string type
text notes
timestamp created_at
timestamp updated_at
}
DIAGNOSIS {
uuid id PK
uuid encounter_id FK
string code
string description
string source
timestamp created_at
timestamp updated_at
}
PRESCRIPTION {
uuid id PK
uuid encounter_id FK
uuid prescriber_id FK
string medication_code
string medication_name
string dosage
string frequency
string duration
timestamp created_at
timestamp updated_at
}
TREATMENT_PLAN {
uuid id PK
uuid encounter_id FK
string plan_type
string description
string status
timestamp created_at
timestamp updated_at
}
AUDIT_ENTRY {
uuid id PK
uuid entity_id FK
string entity_type
string action
jsonb changes
uuid actor_id
timestamp occurred_at
}
PATIENT ||--o{ ENCOUNTER : "has"
ENCOUNTER ||--o{ DIAGNOSIS : "contains"
ENCOUNTER ||--o{ PRESCRIPTION : "contains"
ENCOUNTER ||--o{ TREATMENT_PLAN : "contains"
AUDIT_ENTRY }o--|| ENCOUNTER : "logs"
AUDIT_ENTRY }o--|| DIAGNOSIS : "logs"
AUDIT_ENTRY }o--|| PRESCRIPTION : "logs"
AUDIT_ENTRY }o--|| TREATMENT_PLAN : "logs"
```

**Diagram sources**
- [database.py](file://backend/database.py)

**Section sources**
- [database.py](file://backend/database.py)

### API Endpoints for Medical Records
Endpoints enable creation, updates, and retrieval of medical records:
- Create Encounter: POST /encounters
- Update Encounter: PATCH /encounters/{id}
- Get Encounter: GET /encounters/{id}
- Create Diagnosis: POST /encounters/{encounterId}/diagnoses
- Update Diagnosis: PATCH /encounters/{encounterId}/diagnoses/{id}
- Get Diagnoses: GET /encounters/{encounterId}/diagnoses
- Create Prescription: POST /encounters/{encounterId}/prescriptions
- Update Prescription: PATCH /encounters/{encounterId}/prescriptions/{id}
- Get Prescriptions: GET /encounters/{encounterId}/prescriptions
- Create Treatment Plan: POST /encounters/{encounterId}/treatment-plans
- Update Treatment Plan: PATCH /encounters/{encounterId}/treatment-plans/{id}
- Get Treatment Plans: GET /encounters/{encounterId}/treatment-plans
- Get Patient Profile: GET /patients/{id}/profile
- Export Report: GET /reports/{encounterId}/pdf

These endpoints are invoked from the frontend via the API service module and handled by the backend server.

```mermaid
flowchart TD
Start(["Request Received"]) --> Route["Route to Handler"]
Route --> Validate["Validate Payload & Auth"]
Validate --> Valid{"Valid?"}
Valid --> |No| Error["Return 4xx Error"]
Valid --> |Yes| Persist["Persist to Database"]
Persist --> Success["Return 2xx Response"]
Success --> Notify["Optional: Trigger PDF/WhatsApp"]
Notify --> End(["Done"])
Error --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

### Record Entry Workflows
Typical workflows:
- Doctor creates an encounter and adds diagnoses, prescriptions, and treatment plans during a visit.
- Pharmacist reviews prescriptions and may add dispensing notes.
- Receptionist schedules encounters and collects basic patient information.
- Admin and Accountant access aggregated reports and summaries.

```mermaid
sequenceDiagram
participant Doc as "Doctor"
participant UI as "DoctorDashboard.js"
participant API as "api.js"
participant Server as "main.py"
participant DB as "database.py"
Doc->>UI : "Start new visit"
UI->>API : "POST /encounters"
API->>Server : "Create Encounter"
Server->>DB : "Insert Encounter"
DB-->>Server : "Encounter ID"
Server-->>API : "Encounter Created"
API-->>UI : "Show form for diagnoses/prescriptions/plans"
UI->>API : "POST diagnoses/prescriptions/treatment-plans"
API->>Server : "Persist Records"
Server->>DB : "Write Records + Audit"
DB-->>Server : "OK"
Server-->>API : "Success"
API-->>UI : "Updated Profile"
```

**Diagram sources**
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Validation Rules for Medical Data
Common validation rules include:
- Required fields: patient identifier, encounter timestamps, diagnosis codes, prescription medication details.
- Format constraints: ISO dates, valid medication codes, standardized units.
- Business rules: prescriptions must reference a valid encounter; diagnoses must be linked to an encounter; treatment plans must have a defined status.
- Cross-field checks: dosage and frequency consistency; contraindication flags when integrated with CDSS.

Validation occurs at the API layer before persistence and returns descriptive errors for client-side correction.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Versioning and Audit Trails
- Versioning: Each update creates a new version snapshot or maintains a version number per entity to preserve history.
- Audit Trail: Every write operation logs actor, timestamp, entity type, entity id, and change summary.
- Retrieval: Historical views allow clinicians to see evolution of diagnoses, prescriptions, and treatment plans over time.

```mermaid
flowchart TD
A["Update Request"] --> B["Compute Diff"]
B --> C["Create New Version"]
C --> D["Append Audit Entry"]
D --> E["Return Updated Entity"]
```

**Diagram sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

### Integration with Clinical Decision Support Systems (CDSS)
Potential integration points:
- Real-time checks for drug-drug interactions and allergies during prescription creation.
- Alerts for guideline adherence when adding diagnoses or selecting treatments.
- Optional webhook or API call to external CDSS service before persisting sensitive changes.

Integration can be implemented as middleware in the backend that invokes CDSS endpoints and enforces responses.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Security Measures and Compliance
- Authentication and Authorization: Role-based access control ensures only authorized users can modify records.
- Encryption: Transport encryption via HTTPS; consider field-level encryption for highly sensitive attributes.
- Auditability: Immutable audit entries support compliance reporting and incident investigation.
- Data Minimization: Only necessary fields are transmitted and stored.
- Compliance: Align with healthcare regulations (e.g., HIPAA/GDPR) by enforcing consent, retention policies, and secure disposal.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Dependency Analysis
The frontend dashboards depend on the API service module, which communicates with the backend server. The backend depends on the database layer and optional services for PDF and WhatsApp.

```mermaid
graph LR
UPP["UnifiedPatientProfile.js"] --> API["api.js"]
DD["DoctorDashboard.js"] --> API
PD["PharmacistDashboard.js"] --> API
RD["ReceptionistDashboard.js"] --> API
AD["AdminDashboard.js"] --> API
AC["AccountantDashboard.js"] --> API
API --> MAIN["main.py"]
MAIN --> DB["database.py"]
MAIN --> PDF["pdf_service.py"]
MAIN --> WA["whatsapp_service.py"]
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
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
- Indexing: Ensure indexes on foreign keys (patient_id, encounter_id) and frequently queried fields (dates, codes).
- Pagination: Implement pagination for lists of diagnoses, prescriptions, and treatment plans.
- Caching: Cache read-heavy endpoints like patient profiles where appropriate.
- Batch Operations: Use batch inserts for bulk imports while maintaining audit entries.
- Asynchronous Tasks: Offload PDF generation and notifications to background jobs to reduce latency.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Validation Errors: Check required fields and formats; review error messages returned by the API.
- Authorization Failures: Verify user roles and permissions; ensure tokens are present and valid.
- Database Errors: Inspect connection settings and schema mismatches; check constraint violations.
- Service Failures: Confirm availability of PDF and WhatsApp services; implement retries and fallbacks.

Use test endpoints to validate behavior and inspect logs for detailed diagnostics.

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Conclusion
The medical records management system provides robust capabilities for storing, updating, and retrieving clinical data with strong versioning and audit trails. The layered architecture supports scalability and maintainability, while role-based dashboards enable efficient workflows across clinical and administrative staff. Adhering to validation rules, security measures, and compliance requirements ensures safe and reliable handling of sensitive medical information.