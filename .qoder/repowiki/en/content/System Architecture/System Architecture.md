# System Architecture

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [package.json](file://frontend/package.json)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Security Architecture](#security-architecture)
9. [Scalability and Healthcare Data Management](#scalability-and-healthcare-data-management)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction
This document describes the H1MS2 system architecture, focusing on a client-server design with a React frontend and a Python backend. The system follows a microservices-inspired pattern by separating concerns into dedicated services for PDF generation and WhatsApp messaging, while maintaining a unified API surface. It explains component interactions including authentication flow, data persistence through a database layer, role-based access control (RBAC), context-based state management, and RESTful API design. Diagrams illustrate data flows, security boundaries, and scalability considerations tailored for healthcare data management.

## Project Structure
The repository is organized into two primary layers:
- Frontend (React): UI components, routing, authentication context, and API service layer.
- Backend (Python): HTTP server entry point, database integration, and specialized services for PDF and WhatsApp operations.

```mermaid
graph TB
subgraph "Frontend"
FE_Index["index.js"]
FE_App["App.js"]
FE_AuthCtx["context/AuthContext.js"]
FE_API["services/api.js"]
FE_Login["pages/LoginPage.js"]
FE_Dashboards["pages/*Dashboard.js"]
FE_Profile["pages/UnifiedPatientProfile.js"]
FE_Layout["components/layout/Header.js<br/>components/layout/Sidebar.js"]
FE_WA["components/WhatsAppDrawer.js"]
end
subgraph "Backend"
BE_Main["main.py"]
BE_DB["database.py"]
BE_PDF["services/pdf_service.py"]
BE_WA["services/whatsapp_service.py"]
BE_Req["requirements.txt"]
end
FE_Index --> FE_App
FE_App --> FE_AuthCtx
FE_App --> FE_API
FE_Login --> FE_API
FE_Dashboards --> FE_API
FE_Profile --> FE_API
FE_Layout --> FE_API
FE_WA --> FE_API
FE_API --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_PDF
BE_Main --> BE_WA
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)

## Core Components
- Frontend Application Shell: Initializes the React app, sets up global providers, and configures routing.
- Authentication Context: Manages user session state, roles, and token lifecycle across the application.
- API Service Layer: Encapsulates HTTP requests to the backend, centralizing endpoints and error handling.
- Role-Based Dashboards: Separate pages for Admin, Doctor, Accountant, Pharmacist, and Receptionist with RBAC guards.
- Unified Patient Profile: A consolidated view for patient data, integrating records from multiple departments.
- Backend Server: Entry point exposing REST endpoints, orchestrating business logic, and delegating to services.
- Database Integration: Centralized data access abstraction for CRUD operations and transactions.
- Specialized Services:
  - PDF Service: Generates reports and documents.
  - WhatsApp Service: Sends messages and integrates with external messaging APIs.

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Architecture Overview
H1MS2 implements a clear separation between the React frontend and Python backend. The frontend handles UI rendering, local state via context, and API calls. The backend exposes REST endpoints that coordinate business logic, persist data, and delegate specialized tasks to microservices-like modules (PDF and WhatsApp).

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "React App"
participant AuthCtx as "AuthContext"
participant API as "API Service"
participant BE as "Backend Server"
participant DB as "Database"
participant PDF as "PDF Service"
participant WA as "WhatsApp Service"
User->>FE : Open LoginPage
FE->>API : POST /auth/login
API->>BE : Forward login request
BE->>DB : Validate credentials
DB-->>BE : User record + role
BE-->>API : JWT token + role
API-->>FE : Token + role
FE->>AuthCtx : Set session state
Note over FE,AuthCtx : User authenticated and authorized
User->>FE : Request Patient Report
FE->>API : GET /reports/patient/{id}
API->>BE : Forward report request
BE->>DB : Fetch patient data
DB-->>BE : Patient data
BE->>PDF : Generate PDF
PDF-->>BE : PDF bytes
BE-->>API : PDF response
API-->>FE : Download PDF
User->>FE : Send WhatsApp Message
FE->>API : POST /messages/whatsapp
API->>BE : Forward message request
BE->>WA : Send via WhatsApp API
WA-->>BE : Delivery status
BE-->>API : Status response
API-->>FE : Confirmation
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Frontend Application Shell and Routing
- index.js bootstraps the React application and mounts the root component.
- App.js configures routes, global providers, and layout wrappers.
- Layout components (Header, Sidebar) provide navigation and contextual actions.

```mermaid
flowchart TD
Start(["App Initialization"]) --> Mount["Mount Root Component"]
Mount --> Routes["Configure Routes"]
Routes --> Layout["Render Header & Sidebar"]
Layout --> Pages["Load Page Components"]
Pages --> End(["Ready for Interaction"])
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Authentication Flow and Context-Based State Management
- LoginPage triggers authentication by calling the API service.
- AuthContext stores tokens and role information, enabling protected routes and UI gating.
- Protected dashboards check roles before rendering content.

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "LoginPage"
participant API as "API Service"
participant BE as "Backend Server"
participant Auth as "AuthContext"
User->>Login : Enter credentials
Login->>API : POST /auth/login
API->>BE : Authenticate
BE-->>API : {token, role}
API-->>Login : Response
Login->>Auth : Set token + role
Auth-->>Login : Updated state
Login-->>User : Redirect to dashboard
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

### Role-Based Access Control (RBAC)
- Dashboards are role-specific: Admin, Doctor, Accountant, Pharmacist, Receptionist.
- AuthContext validates roles to guard route access and feature visibility.
- Backend enforces authorization at endpoint level based on roles.

```mermaid
classDiagram
class AuthContext {
+state : {token, role}
+setSession(token, role)
+requireRole(requiredRole)
}
class AdminDashboard
class DoctorDashboard
class AccountantDashboard
class PharmacistDashboard
class ReceptionistDashboard
AuthContext <.. AdminDashboard : "guards"
AuthContext <.. DoctorDashboard : "guards"
AuthContext <.. AccountantDashboard : "guards"
AuthContext <.. PharmacistDashboard : "guards"
AuthContext <.. ReceptionistDashboard : "guards"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

### Unified Patient Profile and Data Persistence
- UnifiedPatientProfile aggregates patient data from multiple sources.
- API service fetches data via REST endpoints; backend coordinates database queries and returns structured responses.

```mermaid
sequenceDiagram
participant User as "User"
participant Profile as "UnifiedPatientProfile"
participant API as "API Service"
participant BE as "Backend Server"
participant DB as "Database"
User->>Profile : Open Patient Profile
Profile->>API : GET /patients/{id}/unified
API->>BE : Forward request
BE->>DB : Query patient records
DB-->>BE : Aggregated data
BE-->>API : Structured response
API-->>Profile : Render profile
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Microservices Pattern: PDF and WhatsApp Services
- PDF Service encapsulates document generation logic.
- WhatsApp Service handles messaging integrations.
- Backend routes requests to these services based on endpoint type.

```mermaid
flowchart TD
BE["Backend Server"] --> PDF["PDF Service"]
BE --> WA["WhatsApp Service"]
PDF --> DB["Database"]
WA --> Ext["External Messaging API"]
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)

## Dependency Analysis
The frontend depends on React ecosystem packages defined in package.json, while the backend relies on Python dependencies listed in requirements.txt. The API service layer abstracts HTTP calls, reducing coupling between UI components and backend endpoints.

```mermaid
graph TB
FE_Pkg["frontend/package.json"] --> FE_Code["Frontend Code"]
BE_Req["backend/requirements.txt"] --> BE_Code["Backend Code"]
FE_Code --> API["API Service"]
API --> BE_Code
BE_Code --> DB["Database"]
BE_Code --> PDF["PDF Service"]
BE_Code --> WA["WhatsApp Service"]
```

**Diagram sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

## Performance Considerations
- Caching: Implement client-side caching for frequently accessed patient profiles and reports.
- Pagination: Use pagination for large datasets such as lab results or billing records.
- Lazy Loading: Load dashboard components and heavy features on demand.
- Connection Pooling: Optimize database connections in the backend to handle concurrent requests.
- Asynchronous Operations: Offload PDF generation and WhatsApp messaging to background jobs where feasible.

[No sources needed since this section provides general guidance]

## Security Architecture
- Authentication: JWT-based token issuance upon successful login; stored securely in frontend context.
- Authorization: Role checks enforced both in frontend (UI gating) and backend (endpoint protection).
- HTTPS: All API communications should be secured over TLS.
- Input Validation: Validate and sanitize inputs on both frontend and backend.
- Secrets Management: Store sensitive configuration (e.g., WhatsApp API keys) in environment variables.

```mermaid
sequenceDiagram
participant Client as "Client"
participant FE as "Frontend"
participant BE as "Backend"
participant DB as "Database"
Client->>FE : Login Request
FE->>BE : POST /auth/login
BE->>DB : Verify credentials
DB-->>BE : User + Role
BE-->>FE : JWT Token
FE->>FE : Store Token in Context
Client->>FE : Protected Request
FE->>BE : GET /protected (with JWT)
BE->>BE : Validate Token + Role
BE-->>FE : Authorized Response
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Scalability and Healthcare Data Management
- Horizontal Scaling: Deploy multiple instances of the backend behind a load balancer.
- Stateless Design: Keep backend sessions stateless using JWT; store session state externally if needed.
- Database Sharding: Partition large datasets (e.g., patient records) by department or region.
- Message Queues: Introduce queues for asynchronous tasks like PDF generation and WhatsApp notifications.
- Audit Logging: Maintain immutable logs for compliance and traceability in healthcare environments.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Authentication Failures: Check token validity, expiration, and role claims.
- API Errors: Inspect HTTP status codes and error payloads returned by the backend.
- Database Connectivity: Verify connection strings, credentials, and network reachability.
- WhatsApp Integration: Validate API keys, phone number formats, and delivery statuses.
- PDF Generation: Ensure required fonts and libraries are installed; check memory usage during generation.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

## Conclusion
H1MS2 adopts a robust client-server architecture with clear separation between React frontend and Python backend. The system leverages microservices-inspired patterns for specialized tasks, enforces RBAC for secure access, and uses context-based state management for seamless user experiences. With attention to performance, security, and scalability, the architecture supports healthcare data management needs while remaining maintainable and extensible.

[No sources needed since this section summarizes without analyzing specific files]