# Patient Registration

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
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
This document explains the patient registration functionality in H1MS2, focusing on how new patients are added to the system through the frontend form and backend API. It covers:
- Frontend components involved in collecting and validating patient data
- Backend endpoints for creating patients and setting up initial records
- Data validation rules and formats
- Error handling patterns
- Integration with authentication
- Data privacy and compliance considerations

## Project Structure
H1MS2 is organized into a Python backend and a React frontend:
- Backend: FastAPI application with database utilities and service modules
- Frontend: React application with pages, services, context providers, and reusable components

```mermaid
graph TB
subgraph "Frontend"
A["UnifiedPatientProfile.js"]
B["api.js"]
C["AuthContext.js"]
D["LoginPage.js"]
end
subgraph "Backend"
E["main.py"]
F["database.py"]
end
A --> B
B --> E
C --> D
E --> F
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)

## Core Components
- Frontend Patient Registration Form
  - Located in the patient profile page component; collects required and optional fields, performs client-side validation, and submits via API service
- API Service Layer
  - Centralized HTTP client that calls backend endpoints with proper headers and error handling
- Backend Endpoints
  - Exposes routes for patient creation and related operations
- Database Utilities
  - Handles connection setup and persistence operations

Key responsibilities:
- Form UI and validation rules (frontend)
- Request formatting and error mapping (frontend service)
- Endpoint routing and business logic (backend)
- Data persistence and schema management (database layer)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The patient registration flow connects the React form to the FastAPI backend, which persists data via the database module. Authentication context ensures only authorized users can create patients.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "UnifiedPatientProfile.js"
participant API as "api.js"
participant Auth as "AuthContext.js"
participant Server as "main.py"
participant DB as "database.py"
User->>Form : Fill registration form
Form->>Form : Client-side validation
Form->>Auth : Check permissions/session
Auth-->>Form : Authorized or redirect
Form->>API : POST /patients (payload)
API->>Server : HTTP request with headers
Server->>DB : Create patient record
DB-->>Server : Success or error
Server-->>API : JSON response
API-->>Form : Response mapped to UI state
Form-->>User : Success message or errors
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Frontend Registration Form
- Purpose: Collect patient details, validate inputs, and submit to backend
- Typical fields:
  - Required: full name, date of birth, gender, contact number, email (if applicable), address
  - Optional: insurance ID, emergency contact, medical history notes
- Validation rules:
  - Required fields must be non-empty
  - Email format validation if provided
  - Phone number format checks
  - Date of birth constraints (e.g., not in the future)
- Submission workflow:
  - On submit, perform client-side validation
  - Gather payload and call API service
  - Handle success by navigating or showing confirmation
  - Handle errors by displaying user-friendly messages

```mermaid
flowchart TD
Start(["Form Submit"]) --> Validate["Validate Inputs"]
Validate --> Valid{"All Valid?"}
Valid --> |No| ShowErrors["Show Field Errors"]
Valid --> |Yes| BuildPayload["Build Payload"]
BuildPayload --> CallAPI["Call api.js endpoint"]
CallAPI --> Resp{"Response OK?"}
Resp --> |No| MapError["Map Error Message"]
Resp --> |Yes| Success["Show Success and Reset"]
ShowErrors --> End(["End"])
MapError --> End
Success --> End
```

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

### API Service Layer
- Responsibilities:
  - Construct requests with correct headers (including auth tokens from context)
  - Serialize payloads and parse responses
  - Normalize errors for UI consumption
- Typical usage:
  - POST to patient creation endpoint
  - Attach session or token from AuthContext
  - Return structured result to caller

```mermaid
sequenceDiagram
participant Form as "UnifiedPatientProfile.js"
participant API as "api.js"
participant Auth as "AuthContext.js"
participant Server as "main.py"
Form->>API : createPatient(payload)
API->>Auth : get current user/token
Auth-->>API : token or null
API->>Server : POST /patients with headers
Server-->>API : {data, error}
API-->>Form : normalized response
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Backend Endpoints and Business Logic
- Endpoints:
  - Patient creation route accepting JSON payload
  - Input validation and sanitization
  - Authorization checks based on authenticated user role
- Business logic:
  - Ensure uniqueness constraints (e.g., email or phone if enforced)
  - Generate internal identifiers (patient ID)
  - Persist record and return standardized response

```mermaid
sequenceDiagram
participant Client as "Frontend"
participant Server as "main.py"
participant DB as "database.py"
Client->>Server : POST /patients {name, dob, gender, ...}
Server->>Server : Validate input & authorize
Server->>DB : Insert patient record
DB-->>Server : success or error
Server-->>Client : {id, status, message}
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Database Schema and Record Setup
- Schema expectations:
  - Patient table with fields for personal information, contact details, and metadata
  - Constraints such as NOT NULL for required fields and unique constraints where applicable
- Initial record setup:
  - Auto-generate primary key (patient ID)
  - Set timestamps for created_at and updated_at
  - Optionally initialize default values for optional fields

```mermaid
erDiagram
PATIENT {
uuid id PK
string full_name
date date_of_birth
enum gender
string phone
string email
text address
string insurance_id
datetime created_at
datetime updated_at
}
```

**Diagram sources**
- [database.py](file://backend/database.py)

**Section sources**
- [database.py](file://backend/database.py)

### Authentication Integration
- The frontend uses an authentication context to manage user sessions and tokens
- Registration requires an authenticated user with appropriate roles
- Login page manages credentials and sets context state used by other pages

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "LoginPage.js"
participant Auth as "AuthContext.js"
participant Server as "main.py"
User->>Login : Enter credentials
Login->>Server : POST /auth/login
Server-->>Login : {token, user}
Login->>Auth : set token and user
Auth-->>Login : context updated
Login-->>User : Redirect to dashboard
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)

## Dependency Analysis
- Frontend dependencies:
  - UnifiedPatientProfile depends on api.js for network calls and AuthContext for authorization
- Backend dependencies:
  - main.py defines routes and orchestrates validation and persistence via database.py
- External integrations:
  - Authentication provider (handled via login flow and token management)
  - Database driver (managed by database.py)

```mermaid
graph LR
UPP["UnifiedPatientProfile.js"] --> API["api.js"]
API --> AUTH["AuthContext.js"]
API --> MAIN["main.py"]
MAIN --> DB["database.py"]
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Client-side validation reduces unnecessary server requests
- Debounce or throttle repeated submissions to prevent duplicate entries
- Use efficient payload structures and avoid sending large optional fields unless necessary
- Backend should implement minimal validation overhead and leverage database constraints for integrity
- Connection pooling and prepared statements in database layer improve throughput

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Validation errors:
  - Ensure all required fields are present and correctly formatted
  - Review field-specific error messages returned by the API
- Network errors:
  - Verify CORS settings and endpoint URLs
  - Check authentication token validity and expiration
- Duplicate entries:
  - Enforce unique constraints on email or phone at the database level
  - Implement idempotency keys for submission retries
- Permission errors:
  - Confirm user roles allow patient creation
  - Review authorization middleware behavior

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Conclusion
The patient registration feature in H1MS2 integrates a React-based form with a FastAPI backend to securely collect, validate, and persist patient data. Proper validation, authorization, and error handling ensure a robust experience. Adhering to data privacy and compliance requirements is essential when handling sensitive health information.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Example Registration Workflow
- Step-by-step usage:
  - Navigate to the patient registration page
  - Fill required fields and optional information
  - Submit the form
  - Observe success or error feedback
  - Confirm the new patient appears in the system

[No sources needed since this section provides general guidance]

### Data Privacy and Compliance
- Minimize data collection to what is necessary
- Encrypt sensitive fields at rest and in transit
- Implement access controls and audit logging
- Provide consent mechanisms where required
- Follow local regulations for health data protection

[No sources needed since this section provides general guidance]