# Data Flow and Communication

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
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
This document explains the end-to-end data flow and communication patterns in H1MS2, covering how React components interact with the API service layer, how backend endpoints process requests, and how database operations are executed. It also documents authentication token handling, session management, real-time communication patterns, caching strategies, data validation, and consistency mechanisms across layers.

## Project Structure
H1MS2 is a full-stack application with:
- Frontend (React): UI components, context-based state for authentication, and an API service module that centralizes HTTP calls.
- Backend (Python/FastAPI or similar): API routes, services, and database integration.
- Services: Specialized modules for PDF generation and WhatsApp messaging.

```mermaid
graph TB
subgraph "Frontend"
A["App.js"]
B["index.js"]
C["components/*"]
D["pages/*"]
E["context/AuthContext.js"]
F["services/api.js"]
end
subgraph "Backend"
G["main.py"]
H["database.py"]
I["services/pdf_service.py"]
J["services/whatsapp_service.py"]
end
A --> B
C --> F
D --> F
E --> F
F --> G
G --> H
G --> I
G --> J
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Core Components
- Frontend API Service: Centralizes HTTP requests, headers (including auth tokens), error handling, and response normalization.
- Authentication Context: Manages user session state, token storage, and provides authenticated request helpers.
- Backend Main Module: Defines API endpoints, orchestrates business logic, and delegates to services and database layer.
- Database Layer: Encapsulates connection management, queries, transactions, and result mapping.
- Services: Domain-specific functionality such as PDF generation and WhatsApp messaging.

Key responsibilities:
- api.js: Builds requests, attaches tokens, handles retries, normalizes responses, and exposes typed methods.
- AuthContext.js: Stores tokens securely, refreshes sessions, and guards protected routes.
- main.py: Validates inputs, enforces authorization, coordinates services, and returns consistent JSON responses.
- database.py: Provides CRUD abstractions, connection pooling, and transaction boundaries.
- pdf_service.py / whatsapp_service.py: Implement external integrations with robust error handling.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Architecture Overview
The system follows a layered architecture:
- Presentation Layer (React components) triggers actions via the API service.
- API Service encapsulates HTTP interactions and ensures consistent request/response shapes.
- Backend endpoints validate, authorize, and orchestrate domain logic.
- Services implement cross-cutting features (PDF, WhatsApp).
- Database layer persists and retrieves data with proper transactions and error propagation.

```mermaid
sequenceDiagram
participant UI as "React Component"
participant Auth as "AuthContext"
participant API as "api.js"
participant BE as "main.py"
participant DB as "database.py"
participant Svc as "Services"
UI->>Auth : "Check session/token"
UI->>API : "Call endpoint method"
API->>Auth : "Attach token if present"
API->>BE : "HTTP POST/GET with headers"
BE->>BE : "Validate input & authorize"
BE->>DB : "Execute query/transaction"
DB-->>BE : "Result or error"
BE->>Svc : "Optional service call"
Svc-->>BE : "Service result or error"
BE-->>API : "JSON response"
API-->>UI : "Normalized data or error"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Frontend API Service (api.js)
Responsibilities:
- Centralize HTTP calls with configurable base URL and headers.
- Attach authentication tokens from AuthContext or local storage.
- Normalize responses into a consistent shape with success/error flags.
- Handle network errors, timeouts, and retry policies where applicable.
- Provide typed methods per resource (e.g., users, patients, appointments).

Data transformation:
- Request payload sanitization and field mapping before sending.
- Response parsing and conversion to domain models used by components.

Error propagation:
- Network failures mapped to user-friendly messages.
- HTTP status codes translated to actionable errors.

Caching strategy:
- Optional in-memory cache for read-only resources with TTL.
- Cache invalidation on mutations.

Validation patterns:
- Client-side schema validation prior to API calls.
- Fallback server-side validation enforced by backend.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Authentication Context (AuthContext.js)
Responsibilities:
- Manage login/logout flows and session state.
- Store access tokens securely and handle refresh logic.
- Provide hooks for components to check authentication and roles.
- Guard routes based on user roles.

Token flow:
- On login, receive token from backend and persist it.
- Attach token to subsequent requests via api.js.
- Refresh token on expiration using a secure refresh endpoint.

Session management:
- In-memory state plus persistent storage for resilience.
- Automatic logout on token expiry or invalidation.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Login Page (LoginPage.js)
Responsibilities:
- Collect credentials and submit to backend authentication endpoint.
- Handle success and error states, redirecting upon successful login.
- Integrate with AuthContext to update session state.

Request-response cycle:
- Sends credentials to backend.
- Receives token and profile; updates context and navigates to dashboard.

Error handling:
- Displays validation errors and network issues.

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

### Dashboards (Admin, Doctor, Pharmacist, Receptionist, Accountant)
Responsibilities:
- Fetch role-specific data via api.js methods.
- Display lists, details, and perform CRUD operations.
- Use AuthContext to enforce role-based visibility.

Data flow:
- On mount, load initial data.
- Trigger mutations on user actions (create/update/delete).
- Update UI state reactively.

Error handling:
- Show loading indicators and error banners.
- Retry failed operations when appropriate.

**Section sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Unified Patient Profile (UnifiedPatientProfile.js)
Responsibilities:
- Aggregate patient data from multiple sources (demographics, visits, prescriptions).
- Coordinate multiple API calls and merge results.
- Provide editing capabilities with optimistic updates.

Data transformation:
- Normalize disparate datasets into a unified model.
- Validate changes before submission.

Consistency mechanisms:
- Optimistic updates with rollback on failure.
- Conflict resolution for concurrent edits.

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

### Layout Components (Header.js, Sidebar.js)
Responsibilities:
- Render navigation and user info.
- Reflect authentication state and roles.
- Provide quick actions like logout.

Integration:
- Read AuthContext to display current user and permissions.
- Trigger logout flow through AuthContext.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### WhatsApp Drawer (WhatsAppDrawer.js)
Responsibilities:
- Interface with WhatsApp service for messaging.
- Queue messages and show delivery status.
- Handle retries and error notifications.

Real-time aspects:
- Polling or WebSocket integration for message status updates.
- Local queue persistence for offline resilience.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Backend Main Module (main.py)
Responsibilities:
- Define REST endpoints for authentication, dashboards, and patient data.
- Validate payloads and enforce authorization.
- Orchestrate services and database operations.
- Return standardized JSON responses with consistent error structures.

Authentication flow:
- Verify tokens and map roles to permissions.
- Issue refresh tokens and handle rotation.

Error handling:
- Map exceptions to HTTP status codes.
- Log detailed errors while exposing safe messages to clients.

**Section sources**
- [main.py](file://backend/main.py)

### Database Layer (database.py)
Responsibilities:
- Manage connections and transactions.
- Provide CRUD abstractions and query builders.
- Ensure data integrity with constraints and validations.

Consistency mechanisms:
- Transaction boundaries for multi-step operations.
- Idempotency keys for critical writes.

Error propagation:
- Translate DB errors to domain-level exceptions.
- Rollback on failures and return meaningful messages.

**Section sources**
- [database.py](file://backend/database.py)

### PDF Service (pdf_service.py)
Responsibilities:
- Generate PDFs from templates and data.
- Handle large payloads and streaming responses.
- Cache generated PDFs to reduce recomputation.

Error handling:
- Graceful fallbacks and retry logic.
- Clear error reporting for template issues.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### WhatsApp Service (whatsapp_service.py)
Responsibilities:
- Send and receive WhatsApp messages.
- Manage queues and delivery receipts.
- Integrate with third-party APIs securely.

Error handling:
- Exponential backoff and circuit breaker patterns.
- Dead-letter queue for failed messages.

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Dependency Analysis
The frontend depends on the API service and authentication context. The backend depends on the database layer and specialized services. Coupling is minimized through clear interfaces and contracts.

```mermaid
graph LR
UI["React Components"] --> API["api.js"]
API --> AUTH["AuthContext.js"]
API --> BE["main.py"]
BE --> DB["database.py"]
BE --> PDF["pdf_service.py"]
BE --> WA["whatsapp_service.py"]
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Performance Considerations
- Frontend caching: Implement in-memory caches with TTL for read-heavy resources; invalidate on mutations.
- Debounce/throttle: Apply to search inputs and frequent UI actions.
- Pagination and lazy loading: Reduce payload sizes and improve perceived performance.
- Backend optimizations: Connection pooling, query optimization, and selective field projection.
- Service-level caching: Cache PDF outputs and WhatsApp statuses where appropriate.
- Concurrency control: Use idempotency keys and optimistic concurrency to prevent conflicts.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Authentication failures: Verify token presence, expiration, and refresh flow; check CORS and headers.
- Network errors: Inspect connectivity, timeouts, and retry policies; log request IDs for tracing.
- Validation errors: Ensure client-side schemas match backend expectations; review error messages.
- Database errors: Check connection pools, transaction rollbacks, and constraint violations.
- Service integration errors: Review rate limits, credentials, and retry/backoff configurations.

Diagnostic steps:
- Enable detailed logging in both frontend and backend.
- Use browser dev tools to inspect network requests and responses.
- Validate payloads against expected schemas.
- Reproduce issues with minimal test cases.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Conclusion
H1MS2 implements a robust, layered architecture that separates concerns between UI, API, services, and data persistence. Authentication and session management are centralized, ensuring secure and consistent access across components. Data transformations, validation, and error handling are applied at each layer to maintain reliability and usability. Caching and consistency mechanisms enhance performance and correctness. Real-time communication patterns support timely updates for messaging and status tracking.

[No sources needed since this section summarizes without analyzing specific files]