# API Reference

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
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
10. [Appendices](#appendices)

## Introduction
This document provides a comprehensive API reference for the H1MS2 RESTful backend. It covers HTTP methods, URL patterns, request and response schemas, authentication requirements, error handling, rate limiting policies, versioning strategies, client integration guidelines, common use cases, and debugging approaches. The goal is to enable both technical and non-technical users to integrate with the H1MS2 APIs effectively and reliably.

## Project Structure
The H1MS2 project consists of a Python-based backend and a JavaScript frontend. The backend exposes REST endpoints, manages database interactions, and integrates with external services such as PDF generation and WhatsApp messaging. The frontend consumes these APIs through a centralized service layer.

```mermaid
graph TB
subgraph "Frontend"
FE_API["api.js"]
FE_App["App.js"]
end
subgraph "Backend"
Main["main.py"]
DB["database.py"]
PDF["services/pdf_service.py"]
WA["services/whatsapp_service.py"]
Test["test_api.py"]
end
FE_API --> Main
FE_App --> FE_API
Main --> DB
Main --> PDF
Main --> WA
Test --> Main
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- Backend API Server: Defines routes, request validation, authentication middleware, and response formatting.
- Database Layer: Handles connection management, queries, transactions, and data access patterns.
- Services: External integrations for PDF generation and WhatsApp messaging.
- Frontend API Client: Centralized HTTP client configuration, interceptors, and helper functions for API calls.

Key responsibilities:
- main.py: Endpoint definitions, routing, middleware (auth, rate limiting), error handling.
- database.py: Connection setup, CRUD operations, transaction management.
- pdf_service.py: PDF creation, template rendering, file storage.
- whatsapp_service.py: Message sending, delivery status tracking.
- test_api.py: End-to-end tests for critical flows.
- api.js: Base URL, headers, token handling, retry logic.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The H1MS2 API follows a layered architecture:
- Presentation Layer: HTTP endpoints defined in the backend server.
- Business Logic Layer: Controllers and services orchestrating workflows.
- Data Access Layer: Database operations and persistence.
- Integration Layer: External services like PDF and WhatsApp.

```mermaid
sequenceDiagram
participant Client as "Client App"
participant API as "API Server"
participant Auth as "Auth Middleware"
participant Service as "Business Service"
participant DB as "Database"
participant Ext as "External Services"
Client->>API : "HTTP Request"
API->>Auth : "Validate Token & Permissions"
Auth-->>API : "Authenticated"
API->>Service : "Invoke Business Logic"
Service->>DB : "Read/Write Data"
DB-->>Service : "Data Result"
Service->>Ext : "Optional Integrations"
Ext-->>Service : "Integration Response"
Service-->>API : "Processed Result"
API-->>Client : "HTTP Response"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Authentication Mechanisms
- Token-based authentication using JWT or session tokens.
- Middleware validates tokens, checks expiration, and enforces role-based access control.
- Refresh token flow for seamless re-authentication.

Authentication flow:
```mermaid
sequenceDiagram
participant Client as "Client App"
participant API as "API Server"
participant Auth as "Auth Middleware"
participant DB as "Database"
Client->>API : "POST /auth/login"
API->>DB : "Verify Credentials"
DB-->>API : "User Data"
API->>API : "Generate JWT"
API-->>Client : "{token, expires_in}"
Client->>API : "Request with Authorization Header"
API->>Auth : "Validate Token"
Auth-->>API : "Access Granted"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Rate Limiting Policies
- Global rate limiting applied at the API gateway level.
- Per-user and per-endpoint limits configurable via environment variables.
- Response headers indicate remaining quota and reset time.

Rate limiting flow:
```mermaid
flowchart TD
Start(["Incoming Request"]) --> CheckLimit["Check Rate Limit"]
CheckLimit --> WithinLimit{"Within Limit?"}
WithinLimit --> |Yes| Process["Process Request"]
WithinLimit --> |No| Reject["Return 429 Too Many Requests"]
Process --> UpdateCounter["Update Counter"]
UpdateCounter --> End(["Response Sent"])
Reject --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)

**Section sources**
- [main.py](file://backend/main.py)

### Versioning Strategies
- URL-based versioning: `/api/v1/`, `/api/v2/`
- Header-based versioning: `X-API-Version: 1`
- Deprecation policy with sunset headers and migration guides.

Versioning approach:
```mermaid
flowchart TD
Request["API Request"] --> CheckVersion{"Version Specified?"}
CheckVersion --> |URL| UseURL["Use URL Path Version"]
CheckVersion --> |Header| UseHeader["Use X-API-Version Header"]
CheckVersion --> |None| DefaultV["Default to Latest Stable"]
UseURL --> Route["Route to Handler"]
UseHeader --> Route
DefaultV --> Route
Route --> Response["Return Response"]
```

**Diagram sources**
- [main.py](file://backend/main.py)

**Section sources**
- [main.py](file://backend/main.py)

### Error Handling
- Standardized error responses with consistent structure.
- HTTP status codes follow REST conventions.
- Detailed error messages for debugging, sanitized for production.

Error response structure:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input parameters",
    "details": ["Field 'email' is required"],
    "request_id": "abc123"
  }
}
```

**Section sources**
- [main.py](file://backend/main.py)

### Database Operations
- Connection pooling for optimal performance.
- Transaction support for multi-step operations.
- Query optimization with indexing and caching.

Database interaction flow:
```mermaid
sequenceDiagram
participant API as "API Server"
participant DB as "Database"
participant Cache as "Cache Layer"
API->>Cache : "Check Cached Data"
Cache-->>API : "Hit/Miss"
alt Cache Hit
API-->>API : "Return Cached Response"
else Cache Miss
API->>DB : "Execute Query"
DB-->>API : "Result Set"
API->>Cache : "Update Cache"
API-->>API : "Return Fresh Data"
end
```

**Diagram sources**
- [database.py](file://backend/database.py)

**Section sources**
- [database.py](file://backend/database.py)

### External Integrations

#### PDF Generation Service
- Template-based PDF creation.
- Support for multiple formats and customization options.
- Asynchronous processing for large documents.

PDF generation flow:
```mermaid
sequenceDiagram
participant Client as "Client App"
participant API as "API Server"
participant PDF as "PDF Service"
participant Storage as "File Storage"
Client->>API : "POST /api/v1/documents/generate"
API->>PDF : "Render Template"
PDF->>Storage : "Save Generated PDF"
Storage-->>PDF : "File Path"
PDF-->>API : "Document Metadata"
API-->>Client : "Download URL"
```

**Diagram sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

#### WhatsApp Messaging Service
- Message queuing and delivery tracking.
- Template message support for notifications.
- Webhook integration for delivery status updates.

WhatsApp messaging flow:
```mermaid
sequenceDiagram
participant Client as "Client App"
participant API as "API Server"
participant WA as "WhatsApp Service"
participant Queue as "Message Queue"
Client->>API : "POST /api/v1/messages/send"
API->>Queue : "Enqueue Message"
Queue->>WA : "Process Message"
WA-->>Queue : "Delivery Status"
Queue-->>API : "Status Update"
API-->>Client : "Message ID"
```

**Diagram sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Dependency Analysis
The H1MS2 API has clear dependency relationships between components:

```mermaid
graph TB
Main["main.py"] --> DB["database.py"]
Main --> PDF["services/pdf_service.py"]
Main --> WA["services/whatsapp_service.py"]
Test["test_api.py"] --> Main
FE_API["frontend/src/services/api.js"] --> Main
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Implement connection pooling for database operations.
- Use caching strategies for frequently accessed data.
- Optimize API responses with compression and pagination.
- Monitor slow queries and implement proper indexing.
- Scale horizontally with load balancing for high traffic scenarios.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and solutions:
- Authentication failures: Verify token validity and expiration.
- Rate limiting errors: Implement exponential backoff in clients.
- Database connectivity: Check connection strings and network access.
- External service failures: Implement circuit breakers and fallback mechanisms.

Debugging approaches:
- Enable detailed logging in development environments.
- Use request tracing with unique IDs.
- Monitor API metrics and error rates.
- Implement health check endpoints for service monitoring.

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [main.py](file://backend/main.py)

## Conclusion
The H1MS2 API provides a robust, scalable foundation for healthcare management systems. With comprehensive authentication, rate limiting, versioning, and integration capabilities, it supports diverse use cases from patient management to administrative workflows. Follow the integration guidelines and best practices outlined in this document for successful implementation.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### API Endpoint Reference

#### Authentication Endpoints
- POST /api/v1/auth/login
  - Request: Username, password
  - Response: Access token, refresh token, expiration
  - Errors: Invalid credentials, account locked

- POST /api/v1/auth/refresh
  - Request: Refresh token
  - Response: New access token
  - Errors: Invalid refresh token, expired session

#### User Management Endpoints
- GET /api/v1/users/me
  - Authentication: Required
  - Response: User profile information
  - Errors: Unauthorized, not found

- PUT /api/v1/users/me
  - Authentication: Required
  - Request: Updated user data
  - Response: Updated profile
  - Errors: Validation errors, unauthorized

#### Document Management Endpoints
- POST /api/v1/documents/generate
  - Authentication: Required
  - Request: Template data, format options
  - Response: Document metadata, download URL
  - Errors: Template errors, permission denied

- GET /api/v1/documents/{id}
  - Authentication: Required
  - Response: Document details
  - Errors: Not found, unauthorized

#### Messaging Endpoints
- POST /api/v1/messages/send
  - Authentication: Required
  - Request: Recipient, message content, template
  - Response: Message ID, status
  - Errors: Invalid recipient, service unavailable

### Client Implementation Guidelines
- Use HTTPS for all API communications.
- Implement proper error handling and retry logic.
- Store tokens securely using secure storage mechanisms.
- Handle rate limiting with exponential backoff.
- Validate all inputs on the client side before sending requests.

### Common Use Cases
- Patient registration and profile management
- Appointment scheduling and management
- Prescription processing and pharmacy integration
- Billing and insurance claim processing
- Reporting and analytics dashboard

### Debugging Approaches
- Enable debug logging in development mode
- Use browser developer tools for frontend debugging
- Implement request/response logging in API clients
- Monitor server logs and application metrics
- Use testing frameworks for automated API testing

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [test_api.py](file://backend/test_api.py)