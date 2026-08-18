# Authentication and Role Assignment Flow

<cite>
**Referenced Files in This Document**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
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
This document explains the complete authentication flow in H1MS2 from login to role-based dashboard assignment. It covers how user credentials are validated, how roles are determined during authentication, and how session management works on both frontend and backend. It also details the AuthContext implementation for global state management, token handling, and automatic role detection, along with error handling for invalid credentials, expired sessions, and unauthorized access attempts. Finally, it provides troubleshooting guidance for common authentication issues.

## Project Structure
H1MS2 is a full-stack application with:
- Frontend (React): Handles UI, authentication state via context, API calls, and route protection based on roles.
- Backend (Python): Exposes authentication endpoints, validates credentials against the database, and returns tokens and role information.

```mermaid
graph TB
subgraph "Frontend"
A["LoginPage.js"] --> B["AuthContext.js"]
B --> C["api.js"]
B --> D["App.js"]
D --> E["Role Dashboards<br/>Admin/Doctor/Accountant/Pharmacist/Receptionist"]
E --> F["Header.js / Sidebar.js"]
end
subgraph "Backend"
G["main.py"] --> H["database.py"]
end
C --> G
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Core Components
- LoginPage.js: Presents the login form and triggers authentication.
- AuthContext.js: Manages global authentication state, token storage, role detection, and logout.
- api.js: Centralized HTTP client used by the frontend to call backend endpoints.
- App.js: Protects routes based on roles and redirects users to appropriate dashboards.
- Dashboard pages: Render role-specific content after successful authentication.
- Header.js and Sidebar.js: Provide navigation and user controls that depend on authenticated state and role.
- Backend main.py: Implements authentication endpoints and token issuance.
- Backend database.py: Provides data access for user lookup and validation.

Key responsibilities:
- Credential validation occurs on the backend; the frontend receives a token and role.
- AuthContext persists the token and exposes methods like login, logout, and refresh.
- Route guards redirect unauthenticated or unauthorized users.

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The authentication architecture follows a standard token-based pattern:
- The frontend submits credentials to the backend.
- The backend validates credentials against the database and returns an access token and role.
- The frontend stores the token securely and updates global state.
- Protected routes check the token and role before rendering.
- Unauthorized or expired sessions trigger re-authentication flows.

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "LoginPage.js"
participant AuthCtx as "AuthContext.js"
participant API as "api.js"
participant Server as "main.py"
participant DB as "database.py"
User->>Login : Enter username/password
Login->>AuthCtx : Call login(credentials)
AuthCtx->>API : POST /auth/login {username,password}
API->>Server : Forward request
Server->>DB : Validate credentials
DB-->>Server : User record or error
Server-->>API : Token + role (or error)
API-->>AuthCtx : Response
AuthCtx->>AuthCtx : Store token, set role, update state
AuthCtx-->>Login : Success callback
Login-->>User : Redirect to role dashboard
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### AuthContext.js: Global State Management and Token Handling
Responsibilities:
- Maintains authentication state (isAuthenticated, user, role).
- Stores and retrieves tokens from secure storage.
- Provides login/logout functions and token refresh logic.
- Automatically detects role from token payload or server response.
- Exposes helper methods for protected components.

Implementation patterns:
- Uses React Context to share auth state across components.
- Wraps app providers to ensure availability of auth methods.
- Implements token persistence and expiration checks.

Error handling:
- Invalid credentials return clear messages and prevent state updates.
- Expired tokens trigger logout and redirect to login.
- Network errors are caught and surfaced to the UI.

```mermaid
flowchart TD
Start(["Auth.login(credentials)"]) --> Validate["Validate inputs"]
Validate --> CallAPI["Call api.js POST /auth/login"]
CallAPI --> Resp{"Response OK?"}
Resp --> |No| HandleErr["Set error state and show message"]
Resp --> |Yes| Parse["Parse token and role"]
Parse --> Persist["Persist token and user info"]
Persist --> UpdateState["Update global auth state"]
UpdateState --> Done(["Return success"])
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### LoginPage.js: Credential Submission and Redirection
Responsibilities:
- Renders login form and handles input changes.
- Calls AuthContext.login with credentials.
- On success, navigates to the appropriate dashboard based on role.
- Displays error messages for invalid credentials or network failures.

Flow:
- User submits form -> AuthContext.login -> api.js -> backend -> token + role -> redirect.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "LoginPage.js"
participant Ctx as "AuthContext.js"
participant API as "api.js"
participant Srv as "main.py"
User->>Page : Submit credentials
Page->>Ctx : login({username,password})
Ctx->>API : POST /auth/login
API->>Srv : Request
Srv-->>API : Token + role
API-->>Ctx : Response
Ctx-->>Page : onSuccess()
Page->>Page : Navigate to role dashboard
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)

### App.js: Route Protection and Role-Based Redirection
Responsibilities:
- Guards routes based on authentication and role.
- Redirects unauthenticated users to login.
- Redirects authenticated users to their role-appropriate dashboard.
- Ensures only authorized roles can access specific pages.

Behavior:
- Checks token presence and validity.
- Reads role from AuthContext.
- Enforces allowed roles per route.

```mermaid
flowchart TD
Enter(["Route Access"]) --> CheckAuth{"Is authenticated?"}
CheckAuth --> |No| ToLogin["Redirect to /login"]
CheckAuth --> |Yes| CheckRole{"Has required role?"}
CheckRole --> |No| ToHome["Redirect to home or denied page"]
CheckRole --> |Yes| Allow["Render requested page"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)

**Section sources**
- [App.js](file://frontend/src/App.js)

### Dashboard Pages: Role-Specific Content Rendering
Dashboards:
- AdminDashboard.js
- DoctorDashboard.js
- AccountantDashboard.js
- PharmacistDashboard.js
- ReceptionistDashboard.js

Each dashboard:
- Assumes authenticated state and valid role.
- Renders role-specific features and data.
- May include additional authorization checks for sensitive actions.

**Section sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

### Header.js and Sidebar.js: Navigation Based on Auth State
Responsibilities:
- Display user info and role when authenticated.
- Provide logout functionality.
- Conditionally render menu items based on role.

Integration:
- Consume AuthContext to read current user and role.
- Trigger logout via AuthContext.logout.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Backend main.py: Authentication Endpoint and Token Issuance
Responsibilities:
- Implements /auth/login endpoint.
- Validates credentials using database layer.
- Issues access token and includes role information.
- Returns standardized error responses for invalid credentials.

Security considerations:
- Password verification should use secure hashing.
- Tokens should be signed and time-bound.
- Rate limiting and brute-force protection recommended.

**Section sources**
- [main.py](file://backend/main.py)

### Backend database.py: User Lookup and Validation
Responsibilities:
- Provides functions to fetch user records by username.
- Verifies password hashes.
- Returns user profile including role.

Data access patterns:
- Parameterized queries to prevent SQL injection.
- Consistent error handling for missing users.

**Section sources**
- [database.py](file://backend/database.py)

## Dependency Analysis
The authentication flow depends on tight coupling between frontend components and backend services:
- LoginPage.js depends on AuthContext.js for state and actions.
- AuthContext.js depends on api.js for HTTP requests.
- api.js depends on backend main.py endpoints.
- App.js depends on AuthContext.js for route protection.
- Dashboard pages depend on AuthContext.js for role checks.
- Header.js and Sidebar.js depend on AuthContext.js for user state.

```mermaid
graph LR
LoginPage["LoginPage.js"] --> AuthCtx["AuthContext.js"]
AuthCtx --> API["api.js"]
API --> MainPy["main.py"]
AppJS["App.js"] --> AuthCtx
Dashboards["Dashboards"] --> AuthCtx
Header["Header.js"] --> AuthCtx
Sidebar["Sidebar.js"] --> AuthCtx
MainPy --> DB["database.py"]
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Minimize re-renders in AuthContext by memoizing values and avoiding unnecessary state updates.
- Cache token validation results locally to reduce redundant API calls.
- Use efficient database queries with proper indexing on usernames and hashed passwords.
- Implement token refresh strategies to avoid frequent re-authentication.
- Avoid heavy computations in login handlers; delegate to background tasks if needed.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Invalid credentials:
  - Ensure username exists and password matches stored hash.
  - Verify backend validation logic and error responses.
  - Check frontend error display and user feedback.
- Expired sessions:
  - Confirm token expiration settings and refresh logic.
  - Ensure frontend clears stale tokens and redirects to login.
- Unauthorized access:
  - Verify role assignments in user records and token payloads.
  - Check route guards and role checks in App.js and dashboard components.
- Network errors:
  - Inspect CORS settings and backend endpoint availability.
  - Validate api.js configuration and base URL.
- Token storage issues:
  - Ensure secure storage mechanisms and consistent retrieval.
  - Clear corrupted tokens and force re-login.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Conclusion
H1MS2 implements a robust, token-based authentication flow with role-based access control. AuthContext centralizes state management and token handling, while App.js enforces route protection. The backend validates credentials securely and issues tokens with role information. Proper error handling and troubleshooting steps ensure a reliable user experience. Following best practices for security and performance will further strengthen the system.

[No sources needed since this section summarizes without analyzing specific files]