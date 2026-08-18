# Error Handling and Status Codes

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [test_api.py](file://backend/test_api.py)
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
This document defines the API error handling strategy, HTTP status codes, and response formats used across the backend and frontend. It covers standard error responses, validation errors, authentication failures, and system errors. It also provides guidance for debugging information exposure and client-side error handling strategies, along with examples of proper error handling in both backend and frontend implementations.

## Project Structure
The project follows a clear separation between backend (Python/FastAPI or Flask-like services) and frontend (React). The backend exposes REST endpoints and centralizes error handling at the application layer and service layers. The frontend uses a centralized API service and authentication context to manage network errors, authentication states, and user feedback.

```mermaid
graph TB
subgraph "Frontend"
UI["React Pages<br/>and Components"]
APIJS["API Service<br/>(api.js)"]
AUTHCTX["Auth Context<br/>(AuthContext.js)"]
end
subgraph "Backend"
MAIN["Main App<br/>(main.py)"]
DB["Database Layer<br/>(database.py)"]
PDF["PDF Service<br/>(services/pdf_service.py)"]
WA["WhatsApp Service<br/>(services/whatsapp_service.py)"]
end
UI --> APIJS
APIJS --> AUTHCTX
APIJS --> MAIN
MAIN --> DB
MAIN --> PDF
MAIN --> WA
```

**Diagram sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)

**Section sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)

## Core Components
- Backend main entrypoint: Centralized exception handlers, global error middleware, and consistent JSON error responses.
- Database layer: Translates database exceptions into domain-level errors and appropriate HTTP status codes.
- Services (PDF, WhatsApp): Encapsulate external integrations; surface structured errors when upstream calls fail.
- Frontend API service: Normalizes network errors, retries transient failures, and maps backend error payloads to UI state.
- Auth context: Manages token lifecycle, redirects on unauthorized access, and surfaces auth-related messages.

**Section sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)

## Architecture Overview
The error handling architecture ensures consistent error shapes and status codes across all endpoints. Exceptions are caught early, normalized into a standard JSON envelope, and accompanied by appropriate HTTP status codes. The frontend consumes these envelopes to display user-friendly messages and handle recovery flows.

```mermaid
sequenceDiagram
participant Client as "Client App"
participant APIJS as "API Service"
participant Main as "Main App"
participant DB as "Database Layer"
participant Svc as "Service (PDF/WhatsApp)"
Client->>APIJS : "HTTP Request"
APIJS->>Main : "Forward request"
Main->>DB : "Data operation"
DB-->>Main : "Success or DB Exception"
Main->>Svc : "External call"
Svc-->>Main : "Success or Service Exception"
Main-->>APIJS : "JSON Response or Error Envelope"
APIJS-->>Client : "Normalized response or error"
```

**Diagram sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)

## Detailed Component Analysis

### Backend Error Handling Strategy
- Global exception handlers convert unhandled exceptions into standardized JSON error responses with appropriate HTTP status codes.
- Validation errors return 422 Unprocessable Entity with field-level details.
- Authentication failures return 401 Unauthorized with a message indicating missing or invalid credentials/token.
- Authorization failures return 403 Forbidden with a descriptive reason.
- Resource not found returns 404 Not Found.
- Conflict scenarios return 409 Conflict.
- Rate limiting returns 429 Too Many Requests.
- Server errors return 500 Internal Server Error with minimal debug info in production and richer details in development.

Recommended JSON error envelope:
- code: machine-readable error code
- message: human-readable message
- details: optional object/array with field-level or contextual details
- trace_id: optional correlation ID for debugging

Status code mapping:
- 2xx: Success
- 400: Bad Request (malformed input)
- 401: Unauthorized (missing/invalid token)
- 403: Forbidden (insufficient permissions)
- 404: Not Found
- 409: Conflict
- 422: Validation Error
- 429: Rate Limited
- 500: Internal Server Error
- 502/503/504: Upstream/Service unavailable

Debugging information:
- Development: include stack traces and request context.
- Production: include only trace_id and sanitized message.

**Section sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](backend/services/whatsapp_service.py#L1-L200)

### Database Layer Errors
- Translate database exceptions into domain errors.
- Map unique constraint violations to 409 Conflict.
- Map connection/timeouts to 503 Service Unavailable with retry guidance.
- Provide trace_id and sanitized messages.

**Section sources**
- [database.py:1-200](file://backend/database.py#L1-L200)

### Service Layer Errors (PDF, WhatsApp)
- Wrap external API calls with try/catch blocks.
- Return 502 Bad Gateway for upstream failures, 504 Gateway Timeout for timeouts, and 429 for rate limits.
- Include retry-after hints where applicable.
- Log full error context server-side; expose minimal details to clients.

**Section sources**
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

### Frontend API Service
- Normalize responses: extract data, status, headers, and error envelope.
- Retry logic for transient errors (network, 5xx, 429) with exponential backoff.
- Map backend error envelope to UI state and notifications.
- Handle 401 by clearing tokens and redirecting to login.

**Section sources**
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)

### Authentication Context
- Manage token storage and expiration.
- Intercept 401 responses to refresh tokens or force re-login.
- Provide isAuthorized checks and guarded routes.
- Surface user-facing messages for auth failures.

**Section sources**
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)
- [LoginPage.js:1-200](file://frontend/src/pages/LoginPage.js#L1-L200)

## Dependency Analysis
Error handling spans multiple layers. The main app depends on database and service layers, which may throw domain-specific exceptions. The frontend API service depends on network reliability and backend error envelopes.

```mermaid
graph LR
APIJS["api.js"] --> MAIN["main.py"]
MAIN --> DB["database.py"]
MAIN --> PDF["services/pdf_service.py"]
MAIN --> WA["services/whatsapp_service.py"]
APIJS --> AUTHCTX["AuthContext.js"]
```

**Diagram sources**
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)

**Section sources**
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)
- [main.py:1-200](file://backend/main.py#L1-L200)

## Performance Considerations
- Avoid logging sensitive data in error responses.
- Use trace_id to correlate logs without exposing internals.
- Implement retry with backoff for transient errors to reduce load spikes.
- Prefer idempotent retries for safe operations.
- Cache error-prone reads where appropriate to reduce failure rates.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- 401 Unauthorized: Ensure token presence and validity; refresh if expired; clear stale tokens.
- 403 Forbidden: Verify user roles and permissions; check authorization middleware.
- 422 Validation Error: Inspect field-level details; validate inputs before sending.
- 429 Too Many Requests: Respect retry-after header; implement backoff.
- 5xx Server Errors: Check trace_id; review server logs; verify upstream dependencies.

Client-side strategies:
- Show actionable messages to users.
- Provide retry buttons for transient failures.
- Persist and restore partial form data on validation errors.
- Redirect to login on 401 and preserve intended destination.

**Section sources**
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)
- [LoginPage.js:1-200](file://frontend/src/pages/LoginPage.js#L1-L200)

## Conclusion
A robust error handling strategy ensures predictable behavior across the system. Standardized error envelopes, consistent status codes, and clear client-side handling improve reliability and user experience. Adopt the patterns described here to maintain consistency as the codebase evolves.

[No sources needed since this section summarizes without analyzing specific files]