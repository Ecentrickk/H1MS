# State Management with Context API

<cite>
**Referenced Files in This Document**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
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
This document explains the Context-based state management system in H1MS2, focusing on the AuthContext implementation for authentication state management. It covers user session handling, role-based access control (RBAC), and state persistence strategies. It also documents the provider pattern usage, context consumption across components, and best practices to avoid unnecessary re-renders. The authentication flow, token management, and interactions between components and global state are described with diagrams and concrete references to source files.

## Project Structure
The frontend is organized by feature areas:
- Context layer for global state (authentication)
- Pages for role-specific dashboards and login
- Layout components that consume auth state
- Services for API communication

```mermaid
graph TB
subgraph "Frontend"
A["index.js"] --> B["App.js"]
B --> C["AuthContext.js"]
B --> D["LoginPage.js"]
B --> E["AdminDashboard.js"]
B --> F["DoctorDashboard.js"]
B --> G["AccountantDashboard.js"]
B --> H["PharmacistDashboard.js"]
B --> I["ReceptionistDashboard.js"]
B --> J["Header.js"]
B --> K["Sidebar.js"]
D --> L["api.js"]
E --> L
F --> L
G --> L
H --> L
I --> L
end
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Core Components
- AuthContext: Provides authentication state (user, roles, tokens), actions (login, logout, refresh), and persistence helpers.
- App: Wraps the application with the AuthProvider and routes protected pages based on roles.
- LoginPage: Consumes AuthContext to perform login and redirect based on roles.
- Role Dashboards: Consume AuthContext to enforce RBAC and render role-specific UI.
- Layout Components: Header and Sidebar read auth state to show user info and conditional navigation.
- api.js: Centralized HTTP client used by pages and services; integrates with token management.

Key responsibilities:
- Session lifecycle: initialize from storage, validate tokens, handle expiration, and logout.
- RBAC: expose user roles and helper methods to guard routes and UI elements.
- Persistence: persist tokens and minimal user profile safely.
- Performance: memoize values and split contexts to minimize re-renders.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The authentication architecture uses React Context as the single source of truth for auth state. The provider initializes session state from persistent storage, exposes actions, and updates state reactively. Protected routes and UI elements subscribe only to the parts they need to avoid unnecessary re-renders.

```mermaid
sequenceDiagram
participant Browser as "Browser Storage"
participant App as "App.js"
participant Provider as "AuthProvider (AuthContext.js)"
participant Login as "LoginPage.js"
participant API as "api.js"
participant Page as "Role Dashboard"
App->>Provider : Initialize AuthProvider
Provider->>Browser : Read persisted tokens/user
Browser-->>Provider : Tokens/User or empty
App->>Login : Render LoginPage if not authenticated
Login->>API : POST /auth/login with credentials
API-->>Login : { accessToken, refreshToken, user }
Login->>Provider : login({ user, tokens })
Provider->>Browser : Persist tokens/user
Provider-->>App : Update auth state
App->>Page : Redirect to role dashboard
Page->>Provider : UseSelector(user, roles)
Page-->>Page : Render role-specific UI
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

## Detailed Component Analysis

### AuthContext Implementation
Responsibilities:
- State shape: user object, roles array, accessToken, refreshToken, isAuthenticated flag.
- Actions: login, logout, refreshAccessToken, updateProfile.
- Persistence: safe read/write to localStorage/sessionStorage with error handling.
- RBAC helpers: hasRole, hasAnyRole, canAccess.
- Initialization: hydrate state from storage on mount; validate token presence.

Best practices:
- Split large contexts into smaller ones (e.g., AuthState vs AuthActions).
- Memoize derived values using useMemo to prevent re-renders.
- Provide stable function references via useCallback.
- Avoid storing sensitive data in long-lived storage without encryption.

```mermaid
classDiagram
class AuthProvider {
+state.user
+state.roles
+state.accessToken
+state.refreshToken
+state.isAuthenticated
+login(credentials)
+logout()
+refreshAccessToken()
+updateProfile(data)
+hasRole(role) bool
+hasAnyRole(roles) bool
+canAccess(resource) bool
}
class AuthConsumer {
+useAuth()
+useIsAuthenticated()
+useRoles()
}
AuthProvider <.. AuthConsumer : "provides via Context"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Authentication Flow and Token Management
Flow highlights:
- On app start, AuthProvider reads persisted tokens and user.
- LoginPage calls API to authenticate and receives tokens.
- AuthProvider persists tokens and updates global state.
- Protected pages check isAuthenticated and roles before rendering.
- Token refresh logic handles expiration by calling a refresh endpoint and updating storage.

```mermaid
flowchart TD
Start(["App Mount"]) --> Init["Initialize AuthProvider"]
Init --> Hydrate{"Has persisted tokens?"}
Hydrate --> |Yes| Validate["Validate token presence"]
Hydrate --> |No| ShowLogin["Show LoginPage"]
Validate --> Valid{"Tokens valid?"}
Valid --> |Yes| Allow["Allow access"]
Valid --> |No| ShowLogin
ShowLogin --> LoginAction["Submit credentials"]
LoginAction --> API["POST /auth/login"]
API --> Receive["Receive tokens + user"]
Receive --> Persist["Persist tokens/user"]
Persist --> Allow
Allow --> Route["Route to role dashboard"]
Route --> End(["Authenticated"])
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

### Role-Based Access Control (RBAC)
RBAC design:
- Roles stored in user.profile.roles or a dedicated roles field.
- Helper functions: hasRole, hasAnyRole, canAccess determine permissions.
- Route guards in App protect pages by required roles.
- UI guards in layout components hide/show menu items based on roles.

```mermaid
flowchart TD
CheckStart["Check Access"] --> HasUser{"isAuthenticated?"}
HasUser --> |No| Deny["Deny access"]
HasUser --> |Yes| HasRole{"Required role present?"}
HasRole --> |No| Deny
HasRole --> |Yes| Allow["Allow access"]
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Context Consumption Across Components
Consumption patterns:
- LoginPage consumes login action and redirects after success.
- Dashboards consume user and roles to conditionally render content.
- Layout components consume user info and roles to adjust navigation.

```mermaid
sequenceDiagram
participant Consumer as "Component"
participant Context as "AuthContext"
participant Storage as "Browser Storage"
Consumer->>Context : useAuth()
Context-->>Consumer : { user, roles, isAuthenticated, login, logout }
Consumer->>Storage : Optional read/write via helpers
Consumer-->>Consumer : Re-render only when subscribed fields change
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Creating Custom Contexts and Managing Complex State
Guidelines:
- Split concerns: separate auth, notifications, theme, and form state into distinct contexts.
- Keep contexts small and focused; prefer composition over monolithic providers.
- Use selectors to subscribe to minimal slices of state.
- For complex state, consider reducers or libraries like Zustand/Redux Toolkit alongside context.

Example patterns:
- Create a NotificationContext for toast messages.
- Create a ThemeContext for UI themes.
- Compose multiple providers at the root level.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The following diagram shows how components depend on AuthContext and the API service.

```mermaid
graph LR
App["App.js"] --> AuthCtx["AuthContext.js"]
LoginPage["LoginPage.js"] --> AuthCtx
AdminDash["AdminDashboard.js"] --> AuthCtx
DoctorDash["DoctorDashboard.js"] --> AuthCtx
AccountantDash["AccountantDashboard.js"] --> AuthCtx
PharmDash["PharmacistDashboard.js"] --> AuthCtx
ReceptionDash["ReceptionistDashboard.js"] --> AuthCtx
HeaderComp["Header.js"] --> AuthCtx
SidebarComp["Sidebar.js"] --> AuthCtx
LoginPage --> Api["api.js"]
AdminDash --> Api
DoctorDash --> Api
AccountantDash --> Api
PharmDash --> Api
ReceptionDash --> Api
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Minimize re-renders:
  - Use selective subscriptions (only consume needed fields).
  - Memoize derived values with useMemo.
  - Stabilize function references with useCallback.
- Avoid heavy computations inside render; move to effects or memoization.
- Debounce frequent state updates (e.g., typing search inputs).
- Lazy-load dashboards per role to reduce initial bundle size.
- Prefer immutable updates to avoid unnecessary propagation.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Unauthenticated redirects loop:
  - Ensure initialization reads persisted tokens correctly.
  - Verify token validation logic and expiration checks.
- Excessive re-renders:
  - Check for unstable function props passed to consumers.
  - Confirm consumers subscribe only to necessary fields.
- Stale sessions after logout:
  - Clear all persisted tokens and user data on logout.
  - Invalidate any in-memory caches.
- API failures:
  - Implement retry logic for transient errors.
  - Handle 401 responses by refreshing tokens or forcing logout.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2’s Context-based state management centers around a well-structured AuthContext that encapsulates authentication state, actions, and persistence. By adopting the provider pattern, selective consumption, and robust token management, the application achieves secure, scalable, and performant authentication flows. Following the best practices outlined here will help maintain clarity, performance, and security as the system evolves.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Example: Protecting a route with roles
  - Wrap route rendering with a guard that checks hasAnyRole against required roles.
- Example: Conditional UI rendering
  - Hide or show menu items based on hasRole checks in layout components.
- Example: Token refresh interceptor
  - Intercept 401 responses, refresh tokens, retry original request, and update storage.

[No sources needed since this section provides general guidance]