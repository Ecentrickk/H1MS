# API Service Layer

<cite>
**Referenced Files in This Document**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [package.json](file://frontend/package.json)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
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
This document explains the centralized API service layer in H1MS2 that handles HTTP requests, authentication, error management, and response processing. It focuses on the api.js service as the single source of truth for all network calls across the application, ensuring consistent behavior, reusable logic, and maintainable code.

## Project Structure
The frontend organizes API-related functionality under a dedicated services directory. The central api.js module encapsulates HTTP configuration, request/response handling, and authentication integration. Pages and components import this service to perform data operations without duplicating networking logic.

```mermaid
graph TB
subgraph "Frontend"
A["Pages<br/>Login, Dashboards"] --> B["Components"]
B --> C["Services<br/>api.js"]
C --> D["Backend API"]
end
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)

## Core Components
- Centralized API client: A single entry point for all HTTP requests, configured with base URL, headers, timeouts, and interceptors.
- Authentication integration: Reads tokens from context or storage and attaches them to outgoing requests; refreshes tokens when necessary.
- Error handling: Normalizes backend errors into consistent shapes, surfaces user-friendly messages, and logs diagnostic details.
- Response processing: Parses JSON responses, unwraps payloads, and provides typed helpers for common success/error cases.
- Request utilities: Provides convenience methods for GET, POST, PUT, PATCH, DELETE, and file uploads.

Key responsibilities:
- Configure fetch/axios instance (base URL, headers, timeout).
- Attach Authorization header using token from AuthContext or local storage.
- Handle 401/403 by triggering logout or token refresh flows.
- Convert network errors into structured error objects.
- Provide loading state hooks or wrappers for UI consistency.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Architecture Overview
The API service layer sits between UI layers and the backend. It abstracts HTTP details, enforces consistent error handling, and centralizes authentication.

```mermaid
sequenceDiagram
participant UI as "UI Component/Page"
participant Auth as "AuthContext"
participant API as "api.js"
participant BE as "Backend API"
UI->>API : "makeRequest(method, url, payload)"
API->>Auth : "getAccessToken()"
Auth-->>API : "token"
API->>BE : "HTTP request with headers"
BE-->>API : "response or error"
API->>API : "normalize error / parse JSON"
API-->>UI : "data or throw standardized error"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Detailed Component Analysis

### Centralized API Client (api.js)
Responsibilities:
- Base configuration: base URL, default headers (Content-Type, Accept), timeouts, and retry policies.
- Interceptors: attach auth tokens, log requests/responses, handle global errors, and manage retries.
- Methods: get, post, put, patch, delete, uploadFile, downloadFile.
- Helpers: unwrapResponse, ensureSuccess, mapError, withLoading wrapper.

Typical usage pattern:
- Import the service.
- Call a method like get('/patients') or post('/auth/login', body).
- Handle success data and catch standardized errors.
- Integrate with component-level loading states.

```mermaid
flowchart TD
Start(["Call API Method"]) --> BuildReq["Build Request Object"]
BuildReq --> AttachAuth{"Has Token?"}
AttachAuth --> |Yes| AddHeader["Attach Authorization Header"]
AttachAuth --> |No| SkipAuth["Skip Auth Header"]
AddHeader --> Send["Send HTTP Request"]
SkipAuth --> Send
Send --> Resp{"Status OK?"}
Resp --> |Yes| Parse["Parse JSON / Unwrap Payload"]
Resp --> |No| HandleErr["Normalize Error & Retry?"]
HandleErr --> Retry{"Retry Allowed?"}
Retry --> |Yes| Backoff["Backoff Delay"]
Backoff --> Send
Retry --> |No| ThrowErr["Throw Standardized Error"]
Parse --> ReturnData["Return Data"]
ThrowErr --> ReturnData
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Authentication Integration (AuthContext.js)
Responsibilities:
- Manage login/logout state and token lifecycle.
- Expose getCurrentToken() and setToken().
- Trigger logout on 401 and optionally refresh tokens.
- Persist token securely (e.g., localStorage/sessionStorage).

Integration points:
- api.js reads the current token before each request.
- On 401, api.js invokes AuthContext logout or refresh flow.
- Protected routes guard based on AuthContext state.

```mermaid
classDiagram
class AuthContext {
+state
+login(credentials) Promise
+logout() void
+getCurrentToken() string|null
+setToken(token) void
+isAuthenticated() boolean
}
class ApiService {
+get(url, options) Promise
+post(url, data, options) Promise
+put(url, data, options) Promise
+patch(url, data, options) Promise
+delete(url, options) Promise
-attachAuth(request) void
-handleError(response) Error
}
ApiService --> AuthContext : "reads token"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Usage in Pages and Components
Patterns:
- Use async functions to call api.js methods.
- Maintain local loading/error states in components.
- Display user-friendly messages and retry buttons.
- Example pages: LoginPage, AdminDashboard, DoctorDashboard, AccountantDashboard, PharmacistDashboard, ReceptionistDashboard, UnifiedPatientProfile.

Common flow:
- Set loading true.
- Call api.get/post/etc.
- On success, update state with data.
- On error, show message and optionally retry.
- Finally, set loading false.

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### Implementing New API Endpoints
Steps:
- Define endpoint constants (URLs) near the top of api.js.
- Create a thin wrapper function for the endpoint (e.g., fetchPatients, createAppointment).
- Use appropriate HTTP method and payload shape.
- Return normalized data or throw standardized errors.
- Consume in pages/components via the wrapper.

Best practices:
- Keep URLs centralized.
- Validate inputs before sending.
- Separate business logic from networking.
- Add comments for required fields and expected responses.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Handling Loading States
Approaches:
- Component-level state: isLoading, error, data.
- Higher-order wrapper: withLoading(asyncFn) returns a promise that resolves with { data, error }.
- React Query/SWR: optional future enhancement for caching and background refetch.

Recommendation:
- For simple apps, use component-level state.
- For complex apps, consider a data-fetching library for automatic caching, retries, and synchronization.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Implementing Retry Mechanisms
Strategy:
- Detect transient errors (network failures, 5xx).
- Apply exponential backoff with jitter.
- Limit maximum retries.
- Do not retry idempotent methods only if safe (GET, HEAD, OPTIONS).

Implementation tips:
- Centralize retry policy in api.js.
- Allow per-request overrides for critical endpoints.
- Log retry attempts for debugging.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Error Handling Strategies
Normalization:
- Map HTTP status codes to domain-specific error types.
- Extract server messages and stack traces.
- Include request metadata (method, URL, timestamp) in logs.

User feedback:
- Show actionable messages (e.g., “Check your internet connection” or “Session expired, please log in again”).
- Provide retry actions where appropriate.

Security:
- Never log sensitive data (tokens, passwords).
- Sanitize error messages before displaying to users.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Timeout Configuration
Guidelines:
- Set reasonable timeouts per environment (dev vs prod).
- Use shorter timeouts for heavy operations.
- Fail fast on network issues and prompt retry.

Configuration:
- Global defaults in api.js.
- Per-request overrides when needed.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Debugging Techniques
- Enable verbose logging in development: log request/response summaries.
- Use browser DevTools Network tab to inspect payloads.
- Add correlation IDs to requests for tracing.
- Mock backend responses during development.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
The API service depends on authentication context and is consumed by pages and components. Keeping it centralized reduces coupling and duplication.

```mermaid
graph LR
App["App.js"] --> Pages["Pages"]
Pages --> Api["api.js"]
Api --> Auth["AuthContext.js"]
Api --> Backend["Backend API"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Performance Considerations
- Deduplicate identical requests using request cancellation or caching strategies.
- Paginate large datasets and avoid fetching unnecessary fields.
- Use compression and efficient serialization.
- Debounce rapid successive calls (e.g., search inputs).
- Monitor network performance and adjust timeouts/retries accordingly.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- 401 Unauthorized: Ensure token exists and is valid; trigger refresh or logout.
- CORS errors: Verify backend CORS settings and preflight requests.
- Timeouts: Increase timeout or optimize backend response time.
- Large payloads: Split requests or compress data.
- Inconsistent errors: Normalize error shapes and add detailed logs.

Debug checklist:
- Inspect headers and cookies.
- Validate request payload schema.
- Check environment variables for base URL.
- Reproduce with minimal example.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Conclusion
The centralized API service layer in H1MS2 ensures consistent, secure, and maintainable communication with the backend. By centralizing HTTP configuration, authentication, error handling, and response processing, it simplifies development and improves reliability across the application. Adopting the patterns described here will help implement new endpoints efficiently and keep the codebase robust.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Quick Reference: Making Authenticated Requests
- Ensure AuthContext has a valid token.
- Call api.get/post/etc. with the endpoint and payload.
- Handle success data and errors uniformly.
- Update component state for loading and results.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Example Endpoints to Implement
- Authentication: login, logout, refresh token.
- Patient management: list patients, get patient details, update profile.
- Appointments: create, update, cancel.
- Billing: generate invoice, pay invoice.
- Reports: fetch dashboard metrics.

**Section sources**
- [api.js](file://frontend/src/services/api.js)