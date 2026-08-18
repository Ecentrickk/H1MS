# Schema Overview

<cite>
**Referenced Files in This Document**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)
- [App.js](file://frontend/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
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
10. [Appendices](#appendices)

## Introduction
This document provides a comprehensive schema overview for the H1MS2 healthcare management system, focusing on database architecture, entity relationships, and data modeling principles. It explains how core entities such as users, patients, appointments, medical records, and financial transactions are structured and related, and outlines normalization practices and design decisions tailored to healthcare data management. The goal is to make the schema accessible to both technical and non-technical readers while providing clear diagrams and references to implementation files.

## Project Structure
The project follows a typical full-stack structure:
- Backend (Python): API server, database layer, and services for PDF generation and WhatsApp notifications.
- Frontend (React): Role-based dashboards, authentication context, and API service integration.

```mermaid
graph TB
subgraph "Frontend"
FE_App["App.js"]
FE_API["services/api.js"]
FE_Auth["context/AuthContext.js"]
FE_Dashboards["pages/*Dashboards.js"]
FE_Patient["pages/UnifiedPatientProfile.js"]
end
subgraph "Backend"
BE_Main["main.py"]
BE_DB["database.py"]
BE_Services["services/pdf_service.py<br/>services/whatsapp_service.py"]
BE_Req["requirements.txt"]
BE_Test["test_api.py"]
end
FE_App --> FE_API
FE_App --> FE_Auth
FE_Dashboards --> FE_API
FE_Patient --> FE_API
FE_API --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_Services
BE_Test --> BE_Main
```

**Diagram sources**
- [App.js](file://frontend/App.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/App.js)

## Core Components
The H1MS2 schema centers around five primary entities:
- Users: System actors with roles (admin, doctor, receptionist, pharmacist, accountant).
- Patients: Individuals receiving care, including demographics and contact details.
- Appointments: Scheduled visits linking patients and providers.
- Medical Records: Clinical notes, diagnoses, prescriptions, and visit summaries.
- Financial Transactions: Billing, payments, invoices, and receipts.

Key modeling principles:
- Normalization: Entities are normalized to reduce redundancy and ensure consistency (e.g., separating users from patients, appointments from records).
- Referential integrity: Foreign keys link appointments to patients and users; medical records reference appointments or patients; transactions reference patients and optionally appointments.
- Auditability: Timestamps and status fields support tracking and reporting across clinical and financial workflows.

High-level ER diagram showing entity connections:

```mermaid
erDiagram
USERS {
uuid id PK
string username
string email
string role
timestamp created_at
timestamp updated_at
}
PATIENTS {
uuid id PK
string first_name
string last_name
string dob
string gender
string phone
string address
timestamp created_at
timestamp updated_at
}
APPOINTMENTS {
uuid id PK
uuid patient_id FK
uuid provider_id FK
datetime scheduled_at
enum status
text notes
timestamp created_at
timestamp updated_at
}
MEDICAL_RECORDS {
uuid id PK
uuid patient_id FK
uuid appointment_id FK
text diagnosis
text notes
json prescriptions
timestamp created_at
timestamp updated_at
}
TRANSACTIONS {
uuid id PK
uuid patient_id FK
uuid appointment_id FK
decimal amount
enum type
enum status
timestamp paid_at
timestamp created_at
timestamp updated_at
}
USERS ||--o{ APPOINTMENTS : "provider_id"
PATIENTS ||--o{ APPOINTMENTS : "patient_id"
PATIENTS ||--o{ MEDICAL_RECORDS : "patient_id"
APPOINTMENTS ||--o{ MEDICAL_RECORDS : "appointment_id"
PATIENTS ||--o{ TRANSACTIONS : "patient_id"
APPOINTMENTS ||--o{ TRANSACTIONS : "appointment_id"
```

**Diagram sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

## Architecture Overview
H1MS2 uses a RESTful API architecture where the frontend consumes endpoints exposed by the backend. The backend manages persistence through a database layer and integrates with external services for PDF generation and WhatsApp messaging.

```mermaid
sequenceDiagram
participant FE as "Frontend App"
participant API as "Backend API"
participant DB as "Database Layer"
participant PDF as "PDF Service"
participant WA as "WhatsApp Service"
FE->>API : "Request : Create Appointment"
API->>DB : "Persist appointment"
DB-->>API : "Success"
API-->>FE : "Appointment created"
FE->>API : "Request : Generate Visit Summary"
API->>DB : "Fetch patient + records"
DB-->>API : "Data"
API->>PDF : "Render summary"
PDF-->>API : "PDF bytes"
API-->>FE : "Download link"
FE->>API : "Request : Send Payment Reminder"
API->>DB : "Query unpaid transactions"
DB-->>API : "List"
API->>WA : "Send message"
WA-->>API : "Status"
API-->>FE : "Notification sent"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Users Entity
- Purpose: Represents system actors and their roles.
- Key attributes: unique identifiers, credentials, role enumeration, timestamps.
- Relationships: Providers link to appointments via provider_id.

Design considerations:
- Role-based access control aligns with dashboard separation in the frontend.
- Separation from patient data ensures privacy and clarity.

**Section sources**
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Patients Entity
- Purpose: Stores demographic and contact information for individuals receiving care.
- Key attributes: name, date of birth, gender, phone, address, timestamps.
- Relationships: One-to-many with appointments, medical records, and transactions.

Design considerations:
- Demographic normalization supports accurate identification and communication.
- Indexing on common query fields improves performance for lookup operations.

**Section sources**
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### Appointments Entity
- Purpose: Schedules visits linking patients and providers.
- Key attributes: scheduled time, status, notes, timestamps.
- Relationships: Many-to-one with patients and users (providers); referenced by medical records and transactions.

Design considerations:
- Status field enables workflow states (scheduled, completed, cancelled).
- Provider linkage supports scheduling and billing attribution.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

### Medical Records Entity
- Purpose: Captures clinical documentation per visit or patient.
- Key attributes: diagnosis, notes, prescriptions (structured JSON), timestamps.
- Relationships: Many-to-one with patients; optional many-to-one with appointments.

Design considerations:
- JSON field allows flexible prescription structures while maintaining relational integrity for core fields.
- Linking to appointments ties clinical notes to specific visits.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

### Financial Transactions Entity
- Purpose: Tracks billing, payments, invoices, and receipts.
- Key attributes: amount, type (invoice/payment/refund), status, paid timestamp, timestamps.
- Relationships: Many-to-one with patients; optional many-to-one with appointments.

Design considerations:
- Type and status fields support reconciliation and reporting.
- Optional appointment linkage enables visit-specific billing.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

### Data Flow Patterns
- Appointment creation flow: Frontend requests create appointment; backend persists and returns confirmation.
- Record creation flow: After visit, clinician adds medical record linked to patient and appointment.
- Billing flow: Transactions recorded against patient and optionally appointment; reminders sent via WhatsApp.
- Reporting flow: Aggregations across appointments, records, and transactions for dashboards.

```mermaid
flowchart TD
Start(["Start"]) --> CreateAppt["Create Appointment"]
CreateAppt --> PersistAppt["Persist in Database"]
PersistAppt --> ConfirmAppt["Confirm to Frontend"]
ConfirmAppt --> Visit["Visit Occurs"]
Visit --> AddRecord["Add Medical Record"]
AddRecord --> Bill["Generate Transaction"]
Bill --> Pay["Payment Processed"]
Pay --> Report["Reporting & Dashboards"]
Report --> End(["End"])
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Dependency Analysis
The backend depends on database operations and integrates with PDF and WhatsApp services. The frontend depends on API endpoints and authentication context.

```mermaid
graph LR
FE_API["frontend/src/services/api.js"] --> BE_MAIN["backend/main.py"]
BE_MAIN --> BE_DB["backend/database.py"]
BE_MAIN --> BE_PDF["backend/services/pdf_service.py"]
BE_MAIN --> BE_WA["backend/services/whatsapp_service.py"]
FE_AUTH["frontend/src/context/AuthContext.js"] --> BE_MAIN
FE_DASH["frontend/src/pages/*Dashboards.js"] --> FE_API
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)

## Performance Considerations
- Indexing: Ensure indexes on foreign keys (patient_id, provider_id, appointment_id) and frequently queried fields (status, scheduled_at).
- Query optimization: Use joins sparingly; consider denormalization for read-heavy dashboards if necessary.
- Caching: Cache frequent lookups (e.g., user profiles, patient demographics) at the API layer.
- Pagination: Implement pagination for lists of appointments, records, and transactions.
- Asynchronous tasks: Offload PDF generation and WhatsApp messaging to background jobs to avoid blocking API responses.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Authentication failures: Verify token handling in AuthContext and API authorization middleware.
- Missing relationships: Check foreign key constraints and ensure referential integrity when creating appointments and records.
- PDF generation errors: Validate input data and template rendering in pdf_service.
- WhatsApp delivery failures: Inspect message payloads and service connectivity in whatsapp_service.
- API test failures: Run test_api to validate endpoint behavior and database interactions.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)

## Conclusion
The H1MS2 schema emphasizes clarity, normalization, and strong relationships among core healthcare entities. By separating users, patients, appointments, medical records, and financial transactions, the system supports robust clinical and administrative workflows. The architecture leverages a RESTful API, integrates external services for PDF and messaging, and provides role-based dashboards for diverse stakeholders. Following the outlined design principles and performance recommendations will help maintain scalability, reliability, and usability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Glossary: Definitions of key terms (e.g., provider, invoice, reconciliation).
- Migration notes: Guidance for evolving schema changes while preserving data integrity.
- Security considerations: PII protection, encryption at rest and in transit, and audit logging.

[No sources needed since this section provides general guidance]