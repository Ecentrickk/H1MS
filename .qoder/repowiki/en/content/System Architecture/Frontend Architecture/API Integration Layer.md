# API Integration Layer

<cite>
**Referenced Files in This Document**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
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
This document explains the API integration layer that connects the frontend to the backend services. It focuses on the centralized HTTP client, request/response handling, error management, authentication token handling, service method patterns, data transformation utilities, caching strategies, and performance optimizations such as debouncing, response caching, and connection pooling. It also provides guidance for testing API services and mock implementation patterns.

## Project Structure
The project is split into a frontend (React-based) and a backend (Python). The API integration layer spans both sides:
- Frontend: A centralized API service module encapsulates HTTP requests, headers, and error handling. Authentication context manages tokens and exposes them to components.
- Backend: An application entrypoint wires routes to domain services and database access. Services implement business logic and interact with external integrations.

```mermaid
graph TB
subgraph "Frontend"
UI["Components/Pages"]
AuthCtx["AuthContext"]
APISvc["API Service (api.js)"]
end
subgraph "Backend"
App["main.py"]
DB["database.py"]
PDF["pdf_service.py"]
WA["whatsapp_service.py"]
end
UI --> AuthCtx
UI --> APISvc
APISvc --> App
App --> DB
App --> PDF
App --> WA
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Core Components
- Centralized API Client: Encapsulates base URL, headers, interceptors, and common methods (GET, POST, PUT, DELETE). Provides typed wrappers for domain endpoints and normalizes responses/errors.
- Authentication Context: Holds token state, refresh logic, and exposes authenticated fetchers to components.
- Backend Application: Defines routes, maps to services, and orchestrates database and third-party calls.
- Domain Services: Implement specific business operations (e.g., PDF generation, WhatsApp messaging).

Key responsibilities:
- Request normalization and serialization
- Response parsing and validation
- Error categorization and user-friendly messages
- Token injection and refresh flows
- Caching and debouncing hooks
- Retry and backoff policies

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Architecture Overview
The API integration follows a layered architecture:
- Presentation layer (pages/components) triggers actions via the API service.
- API service handles HTTP transport, headers, and error mapping.
- Backend routes delegate to domain services which coordinate persistence and external APIs.

```mermaid
sequenceDiagram
participant Comp as "Component"
participant Auth as "AuthContext"
participant API as "API Service"
participant BE as "Backend App"
participant Svc as "Domain Service"
participant DB as "Database"
Comp->>Auth : "Get token / login"
Auth-->>Comp : "Token + user"
Comp->>API : "Call endpoint()"
API->>BE : "HTTP request (with token)"
BE->>Svc : "Route handler -> service"
Svc->>DB : "Read/Write"
DB-->>Svc : "Data"
Svc-->>BE : "Result"
BE-->>API : "JSON response"
API-->>Comp : "Normalized result or error"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Centralized API Service (HTTP Client)
Responsibilities:
- Base configuration (base URL, timeouts, default headers)
- Interceptors for auth tokens and error mapping
- Typed wrappers for GET/POST/PUT/DELETE
- Response normalization (data envelope, status codes)
- Error classification (network, server, validation)
- Optional caching and debouncing helpers

Patterns:
- Factory-style endpoint functions returning promises
- Consistent error shape with code/message/context
- Configurable retry/backoff for idempotent requests

```mermaid
classDiagram
class APIClient {
+string baseUrl
+object defaults
+get(url, params) Promise
+post(url, body, opts) Promise
+put(url, body, opts) Promise
+delete(url, opts) Promise
-setHeaders(headers) void
-interceptRequest(req) Request
-interceptResponse(res) Response
-normalizeError(err) ApiError
}
class Endpoints {
+login(credentials) Promise
+fetchDashboard() Promise
+createRecord(data) Promise
+updateRecord(id, data) Promise
+deleteRecord(id) Promise
}
APIClient <.. Endpoints : "used by"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Authentication Context and Token Handling
Responsibilities:
- Manage token lifecycle (login, store, refresh, logout)
- Provide authenticated fetch wrapper
- Handle unauthorized responses and silent refresh
- Expose user profile and permissions

Flow:
- Login page authenticates and stores token
- Components read token from context
- API service injects token into Authorization header
- On 401, attempt refresh; if fails, redirect to login

```mermaid
sequenceDiagram
participant Page as "LoginPage"
participant Auth as "AuthContext"
participant API as "API Service"
participant BE as "Backend App"
Page->>Auth : "submit(login)"
Auth->>BE : "POST /auth/login"
BE-->>Auth : "{token, user}"
Auth-->>Page : "setUser(token)"
Page->>API : "call protected endpoint"
API->>BE : "GET /protected (Authorization : Bearer)"
BE-->>API : "200 OK or 401"
alt 401
API->>Auth : "refresh token"
Auth->>BE : "POST /auth/refresh"
BE-->>Auth : "{newToken}"
Auth-->>API : "updated token"
API->>BE : "retry original request"
BE-->>API : "200 OK"
else 200
API-->>Page : "data"
end
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

### Backend Application and Routing
Responsibilities:
- Define REST endpoints
- Validate inputs and authorize requests
- Delegate to domain services
- Return standardized JSON responses and errors

```mermaid
flowchart TD
Start(["HTTP Request"]) --> Route["Match Route"]
Route --> Validate["Validate & Authorize"]
Validate --> |Valid| Service["Call Domain Service"]
Validate --> |Invalid| Err["Return 4xx Error"]
Service --> DB["Database Operations"]
DB --> Result["Build Response"]
Result --> End(["HTTP Response"])
Err --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Data Transformation Utilities
Responsibilities:
- Normalize payloads between frontend models and backend schemas
- Sanitize inputs and coerce types
- Map backend error codes to user-facing messages
- Memoize expensive transformations

Patterns:
- Input validators before network calls
- Output mappers after successful responses
- Centralized error message dictionary

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

### Caching Strategies
Options:
- In-memory cache keyed by request signature
- Time-to-live (TTL) per endpoint
- Stale-while-revalidate pattern for read-heavy endpoints
- Cache invalidation on mutations

Implementation tips:
- Wrap GET endpoints with a cache decorator
- Invalidate caches on POST/PUT/DELETE
- Respect conditional requests (ETag/Last-Modified) when available

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Loading States and Error Boundaries
Patterns:
- Per-request loading flags for optimistic UI
- Global error boundary to catch render-time errors
- Toast/snackbar notifications for transient errors
- Retry buttons for failed requests

Best practices:
- Separate loading states per feature area
- Distinguish network vs server errors
- Provide actionable messages and fallbacks

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)

## Dependency Analysis
The API integration layer has clear separation of concerns:
- Frontend components depend on API service and auth context
- API service depends on environment configuration and optional cache/debounce utilities
- Backend routes depend on services and database layer
- Services may depend on external providers (PDF, WhatsApp)

```mermaid
graph LR
Comp["Components/Pages"] --> APISvc["API Service"]
Comp --> AuthCtx["AuthContext"]
APISvc --> BE["Backend Routes"]
BE --> Svc["Domain Services"]
Svc --> DB["Database"]
Svc --> Ext["External APIs"]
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
Optimization techniques:
- Request debouncing for search and live filters
- Response caching with TTL and invalidation rules
- Connection pooling via HTTP client configuration
- Pagination and field selection to reduce payload size
- Conditional requests (ETag/If-None-Match) where supported
- Lazy loading of heavy resources and route-level code splitting

Guidelines:
- Debounce input-driven queries beyond a minimal threshold
- Cache read-only endpoints aggressively; invalidate on writes
- Use streaming for large file downloads
- Monitor and log latency percentiles

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Network errors: Check connectivity, proxy settings, and CORS configuration
- Authentication failures: Verify token presence, expiration, and refresh flow
- Validation errors: Inspect request payload schema and backend constraints
- Server errors: Correlate backend logs with request IDs and payloads
- Performance regressions: Profile network waterfall and cache hit rates

Debugging steps:
- Enable verbose logging in development
- Capture request/response payloads safely
- Reproduce with minimal test cases
- Use browser dev tools and backend logs together

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

## Conclusion
A robust API integration layer centralizes HTTP concerns, standardizes error handling, and streamlines authentication. By applying consistent patterns for requests, responses, caching, and performance tuning, teams can build responsive, reliable applications. Testing and mocking ensure stability across environments and accelerate development.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Example API Call Patterns
- Login flow: authenticate credentials, store token, redirect
- Protected resource fetch: attach token, handle 401 refresh, display data
- Mutation flow: validate input, send request, show success/error, invalidate cache

[No sources needed since this section provides general guidance]

### Testing Strategies and Mocks
- Unit tests for API wrappers using in-memory mocks
- Integration tests against a test backend or contract tests
- Mock network layer to simulate latency and errors
- Snapshot tests for normalized responses
- E2E tests for critical user journeys

[No sources needed since this section provides general guidance]