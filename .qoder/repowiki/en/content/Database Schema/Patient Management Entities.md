# Patient Management Entities

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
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
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document provides comprehensive documentation for patient-related database entities and their management within H1MS2. It covers patient profiles, medical records, appointment schedules, treatment histories, and cross-departmental data access patterns. It also details field definitions for personal information, medical history, allergies, medications, and diagnostic results, along with data privacy controls, HIPAA compliance considerations, and secure data access patterns. Examples of patient data retrieval queries and update operations for unified patient profile management are included to guide implementation and usage.

## Project Structure
H1MS2 is a full-stack application with a Python backend and a React frontend:
- Backend:
  - main.py: API endpoints and request handling
  - database.py: Database connection and query utilities
- Frontend:
  - UnifiedPatientProfile.js: Unified patient profile page and orchestration
  - api.js: HTTP client abstraction for backend calls
  - AuthContext.js: Authentication context and role-based access control

```mermaid
graph TB
subgraph "Frontend"
UPP["UnifiedPatientProfile.js"]
API["api.js"]
AUTH["AuthContext.js"]
end
subgraph "Backend"
MAIN["main.py"]
DB["database.py"]
end
UPP --> API
API --> MAIN
AUTH --> API
MAIN --> DB
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Core Components
- Patient Profile Entity:
  - Personal Information: name, date of birth, gender, contact details, address, emergency contact
  - Demographics: nationality, language preference, insurance provider and policy number
  - Identification: national ID or passport number (encrypted at rest)
- Medical Record Entity:
  - Allergies: medication, food, environmental; severity and reaction type
  - Medications: current and historical prescriptions; dosage, frequency, prescriber
  - Medical History: chronic conditions, surgeries, hospitalizations, family history
  - Diagnostic Results: lab tests, imaging reports, radiology findings, pathology results
- Appointment Schedule Entity:
  - Visit scheduling: date/time, department, provider, reason for visit, status
  - Reminders and follow-ups: automated notifications and next-of-visit planning
- Treatment History Entity:
  - Procedures and therapies: dates, providers, outcomes, notes
  - Progress tracking: vitals, symptom logs, care plan updates
- Cross-Departmental Access:
  - Role-based permissions: receptionist, doctor, pharmacist, accountant, admin
  - Audit logging: who accessed what and when
  - Data minimization: only necessary fields exposed per role

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Architecture Overview
The system follows a layered architecture:
- Frontend UI layer orchestrates user interactions and displays unified patient profiles
- API layer validates requests, enforces authorization, and delegates to services
- Data layer abstracts database operations and ensures consistent querying and updates

```mermaid
sequenceDiagram
participant User as "Clinician/User"
participant UPP as "UnifiedPatientProfile.js"
participant API as "api.js"
participant MAIN as "main.py"
participant DB as "database.py"
User->>UPP : Open patient profile
UPP->>API : GET /patients/{id}
API->>MAIN : Validate token and role
MAIN->>DB : Query patient profile and records
DB-->>MAIN : Patient data payload
MAIN-->>API : JSON response
API-->>UPP : Render profile
User->>UPP : Update allergies/medications
UPP->>API : PATCH /patients/{id}/records
API->>MAIN : Validate and authorize update
MAIN->>DB : Persist changes and audit log
DB-->>MAIN : Success confirmation
MAIN-->>API : Updated record
API-->>UPP : Refresh UI
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Patient Profile Management
- Retrieval:
  - Endpoint pattern: GET /patients/{id}
  - Parameters: include optional sections like allergies, medications, diagnostics
  - Response: structured JSON with nested sections for each entity
- Updates:
  - Endpoint pattern: PATCH /patients/{id}/records
  - Payload: partial updates for allergies, medications, medical history, diagnostics
  - Validation: required fields, format checks, referential integrity
- Example retrieval query:
  - Fetch patient profile with allergies and current medications
- Example update operation:
  - Add new allergy and update medication list

```mermaid
flowchart TD
Start(["Update Request"]) --> Validate["Validate Payload"]
Validate --> Valid{"Valid?"}
Valid --> |No| Error["Return Validation Error"]
Valid --> |Yes| Authorize["Check Role Permissions"]
Authorize --> Authorized{"Authorized?"}
Authorized --> |No| Forbidden["Return 403 Forbidden"]
Authorized --> |Yes| Persist["Persist Changes"]
Persist --> Audit["Log Audit Entry"]
Audit --> Success["Return Updated Record"]
Error --> End(["End"])
Forbidden --> End
Success --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

### Medical Records and Diagnostics
- Allergies:
  - Fields: allergen type, severity, reaction description, onset date
  - Constraints: unique per patient-allergen pair; severity enum validation
- Medications:
  - Fields: drug name, dosage, frequency, start/end dates, prescriber
  - Constraints: active vs. discontinued flags; interaction checks
- Medical History:
  - Fields: condition names, diagnosis dates, treating provider, notes
  - Constraints: standardized codes where applicable (e.g., ICD-10)
- Diagnostic Results:
  - Fields: test type, result values, reference ranges, report URL
  - Constraints: units normalization; attachment storage references

```mermaid
classDiagram
class Patient {
+string id
+string name
+date dob
+string gender
+string contact
+string address
+string emergencyContact
+string nationality
+string languagePreference
+string insuranceProvider
+string policyNumber
+string identificationEncrypted
}
class Allergy {
+string id
+string patientId
+string allergenType
+string severity
+string reactionDescription
+date onsetDate
}
class Medication {
+string id
+string patientId
+string drugName
+string dosage
+string frequency
+date startDate
+date endDate
+string prescriber
+boolean isActive
}
class MedicalHistory {
+string id
+string patientId
+string conditionName
+date diagnosisDate
+string treatingProvider
+string notes
}
class DiagnosticResult {
+string id
+string patientId
+string testType
+string resultValues
+string referenceRanges
+string reportUrl
}
Patient ||--o{ Allergy : "has many"
Patient ||--o{ Medication : "has many"
Patient ||--o{ MedicalHistory : "has many"
Patient ||--o{ DiagnosticResult : "has many"
```

**Diagram sources**
- [database.py](file://backend/database.py)

**Section sources**
- [database.py](file://backend/database.py)

### Appointment Schedules
- Fields:
  - appointmentId, patientId, providerId, department, scheduledDateTime, reasonForVisit, status
  - remindersEnabled, followUpScheduled, notes
- Operations:
  - Create, read, update, cancel appointments
  - Conflict detection and rescheduling workflows

```mermaid
sequenceDiagram
participant Reception as "Receptionist UI"
participant API as "api.js"
participant MAIN as "main.py"
participant DB as "database.py"
Reception->>API : POST /appointments
API->>MAIN : Validate and check availability
MAIN->>DB : Insert appointment and conflict check
DB-->>MAIN : Success or conflict error
MAIN-->>API : Appointment created or error
API-->>Reception : Confirmation or retry prompt
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

### Treatment Histories
- Fields:
  - procedureId, patientId, procedureType, datePerformed, providerId, outcome, notes
  - associatedMedications, followUpPlan
- Operations:
  - Log procedures, update outcomes, link to medications and diagnostics

```mermaid
flowchart TD
Start(["Log Procedure"]) --> Capture["Capture Procedure Details"]
Capture --> LinkMeds["Link Associated Medications"]
LinkMeds --> LinkDx["Link Diagnostic Results"]
LinkDx --> Save["Save Treatment Record"]
Save --> Notify["Notify Care Team"]
Notify --> End(["End"])
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### Cross-Departmental Data Access Patterns
- Role-Based Access Control:
  - Receptionist: view basic profile and schedule
  - Doctor: full medical records, diagnostics, treatment history
  - Pharmacist: medications and allergies, limited diagnostics
  - Accountant: billing-related fields, anonymized demographics
  - Admin: full access with audit oversight
- Audit Logging:
  - Track access events, modifications, and exports
- Data Minimization:
  - Return only necessary fields based on role and context

```mermaid
graph TB
Roles["Roles<br/>Receptionist, Doctor, Pharmacist, Accountant, Admin"] --> RBAC["Role-Based Access Control"]
RBAC --> Policies["Access Policies"]
Policies --> Audit["Audit Logging"]
Audit --> Compliance["HIPAA Compliance"]
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Dependency Analysis
- Frontend dependencies:
  - UnifiedPatientProfile.js depends on api.js for HTTP calls
  - AuthContext.js provides authentication state and roles
- Backend dependencies:
  - main.py depends on database.py for data operations
  - Authorization middleware integrates with AuthContext-derived roles

```mermaid
graph TB
UPP["UnifiedPatientProfile.js"] --> API["api.js"]
API --> MAIN["main.py"]
MAIN --> DB["database.py"]
AUTH["AuthContext.js"] --> API
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Performance Considerations
- Pagination and filtering:
  - Implement server-side pagination for large datasets (e.g., medical history)
  - Use indexed fields for frequent queries (patientId, appointmentDateTime)
- Caching strategies:
  - Cache static profile data with short TTLs
  - Invalidate cache on updates to ensure consistency
- Connection pooling:
  - Reuse database connections to reduce overhead
- Batch operations:
  - Group related updates into transactions to minimize round trips

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Common issues:
  - Unauthorized access errors due to missing or invalid tokens
  - Validation failures from malformed payloads
  - Database connection timeouts under high load
- Debugging steps:
  - Verify JWT validity and role claims
  - Inspect request/response payloads for inconsistencies
  - Check database connectivity and pool settings
- Recovery actions:
  - Retry failed requests with exponential backoff
  - Rollback transactions on partial failures
  - Escalate persistent issues to administrators

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Conclusion
H1MS2’s patient management system provides a robust foundation for managing patient profiles, medical records, appointments, and treatment histories across departments. With role-based access control, audit logging, and HIPAA-aligned practices, it ensures secure and compliant handling of sensitive health data. The documented components and patterns enable scalable and maintainable development while supporting clinical workflows effectively.

[No sources needed since this section summarizes without analyzing specific files]