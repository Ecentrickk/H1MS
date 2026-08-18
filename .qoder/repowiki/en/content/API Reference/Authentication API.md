# Authentication API

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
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

## Introduction
This document provides comprehensive API documentation for authentication endpoints, covering login/logout functionality, user session management, and role-based access control mechanisms. It includes HTTP methods, URL patterns, request/response schemas, token handling, error responses, example flows, session validation, and integration with the frontend AuthContext.

## Project Structure
The project is split into a Python backend and a React frontend:
- Backend: FastAPI/Flask-style application with routes, database utilities, and services.
- Frontend: React app with context-based authentication state, login page, and API service layer.

```mermaid
graph TB
subgraph "Frontend"
A["AuthContext.js"]
B["LoginPage.js"]
C["api.js"]
end
subgraph "Backend"
D["main.py"]
E["database.py"]
end
B --> C
A --> C
C --> D
D --> E
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- Authentication endpoints (login, logout, refresh, me):
  - POST /auth/login: Authenticate user and return tokens.
  - POST /auth/logout: Invalidate current session/token.
  - POST /auth/refresh: Refresh access token using refresh token.
  - GET /auth/me: Validate session and return current user profile.
- Token handling:
  - Access token: short-lived JWT used to authorize requests.
  - Refresh token: longer-lived token stored securely to obtain new access tokens.
- Session management:
  - Server-side session store or token blacklist for logout invalidation.
  - Cookie flags (HttpOnly, Secure, SameSite) recommended for refresh tokens.
- Role-based access control (RBAC):
  - Roles: admin, doctor, pharmacist, accountant, receptionist.
  - Protected endpoints enforce roles via middleware/decorators.

Request/Response Schemas
- Login Request
  - Method: POST
  - URL: /auth/login
  - Body: { email: string, password: string }
  - Response 200: { access_token: string, refresh_token: string, token_type: string, user: User }
  - Response 401: { error: "invalid_credentials", message: string }
- Logout Request
  - Method: POST
  - URL: /auth/logout
  - Headers: Authorization: Bearer <access_token>
  - Response 200: { message: "logged_out" }
  - Response 401: { error: "unauthorized", message: string }
- Refresh Request
  - Method: POST
  - URL: /auth/refresh
  - Body: { refresh_token: string }
  - Response 200: { access_token: string, token_type: string }
  - Response 401: { error: "invalid_refresh_token", message: string }
- Me Request
  - Method: GET
  - URL: /auth/me
  - Headers: Authorization: Bearer <access_token>
  - Response 200: { user: User }
  - Response 401: { error: "unauthorized", message: string }

User Model
- Fields: id, email, name, role, created_at, updated_at

Error Responses
- Common errors: invalid_credentials, unauthorized, invalid_refresh_token, forbidden, not_found, internal_error.
- Status codes: 400, 401, 403, 404, 500.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
Authentication flow integrates frontend context, API service, backend routes, and database operations.

```mermaid
sequenceDiagram
participant UI as "LoginPage.js"
participant AC as "AuthContext.js"
participant API as "api.js"
participant BE as "main.py"
participant DB as "database.py"
UI->>AC : "submit login form"
AC->>API : "POST /auth/login {email,password}"
API->>BE : "HTTP request"
BE->>DB : "validate credentials"
DB-->>BE : "user record"
BE-->>API : "{access_token, refresh_token, user}"
API-->>AC : "tokens + user"
AC->>AC : "store tokens, set auth state"
AC-->>UI : "redirect to dashboard"
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Authentication Endpoints
- POST /auth/login
  - Validates credentials against the database.
  - Issues access and refresh tokens.
  - Returns user profile with role.
- POST /auth/logout
  - Invalidates current session or blacklists token.
  - Clears client-side tokens.
- POST /auth/refresh
  - Validates refresh token and issues a new access token.
- GET /auth/me
  - Validates access token and returns current user.

Protected Routes Example
- GET /admin/dashboard: requires role admin.
- GET /doctor/patients: requires role doctor.
- GET /pharmacist/inventory: requires role pharmacist.
- GET /accountant/reports: requires role accountant.
- GET /receptionist/schedule: requires role receptionist.

Role-Based Access Control
- Middleware checks role from decoded access token.
- Unauthorized users receive 403 Forbidden.
- Missing/invalid tokens result in 401 Unauthorized.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Frontend Integration: AuthContext
- State management:
  - Stores access_token, refresh_token, and user object.
  - Provides isAuthenticated, isLoading, and error states.
- Actions:
  - login(email, password): calls /auth/login, stores tokens, sets user.
  - logout(): clears tokens and redirects to login.
  - refresh(): obtains new access token using refresh token.
  - checkSession(): validates current session on app start.
- Effects:
  - Intercepts API requests to attach Authorization header.
  - Handles 401 by attempting token refresh or redirecting to login.

Integration Points
- LoginPage uses AuthContext to submit credentials and handle success/failure.
- api.js attaches tokens to requests and handles global errors.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

### Database Layer
- User model:
  - Fields: id, email, name, role, password_hash, created_at, updated_at.
- Operations:
  - find_user_by_email(email): returns user or null.
  - verify_password(user, password): boolean.
  - update_last_login(user_id): timestamp update.

Security Notes
- Passwords are hashed; never store plain text.
- Use parameterized queries to prevent SQL injection.
- Enforce role constraints at the schema level where possible.

**Section sources**
- [database.py](file://backend/database.py)

## Dependency Analysis
The authentication system has clear separation between frontend and backend layers with explicit dependencies.

```mermaid
graph LR
LoginPage["LoginPage.js"] --> AuthContext["AuthContext.js"]
AuthContext --> ApiService["api.js"]
ApiService --> MainPy["main.py"]
MainPy --> DatabasePy["database.py"]
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Token caching:
  - Cache access tokens in memory to avoid repeated network calls.
  - Implement token refresh only when necessary (on 401).
- Rate limiting:
  - Apply rate limits on /auth/login to prevent brute-force attacks.
- Database indexing:
  - Index email field for fast lookups.
- Connection pooling:
  - Use connection pools for database operations.
- Lazy loading:
  - Load protected routes only after successful authentication.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common Issues and Resolutions
- 401 Unauthorized:
  - Check if access token is present and valid.
  - Attempt token refresh; if fails, redirect to login.
- 403 Forbidden:
  - Verify user role matches endpoint requirements.
- 404 Not Found:
  - Ensure correct URL patterns and route definitions.
- 500 Internal Server Error:
  - Inspect backend logs for database or token generation errors.
- Session not persisting:
  - Confirm cookies are set with HttpOnly, Secure, SameSite attributes.
  - Check CORS settings for cross-origin requests.

Debugging Steps
- Frontend:
  - Log API requests/responses in api.js.
  - Inspect AuthContext state changes.
- Backend:
  - Enable debug logging in main.py.
  - Validate token payloads and expiration times.

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Conclusion
The authentication system provides secure login/logout, token-based session management, and role-based access control. The frontend integrates seamlessly with the backend through a well-defined API contract. Proper error handling, performance optimizations, and security practices ensure a robust authentication experience.

[No sources needed since this section summarizes without analyzing specific files]