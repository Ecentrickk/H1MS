# State Management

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
This document explains the Context-based state management system with a focus on the AuthContext implementation and global state patterns for authentication, session handling, and role-based access control (RBAC). It covers how to set up context providers, initialize and update state, consume context in components, and optimize performance. It also includes debugging techniques and migration strategies from local component state to global context state.

## Project Structure
The frontend application organizes authentication and global state around a dedicated context module and consumes it across pages and services:
- Context provider and hooks live in the context directory.
- Pages represent role-specific dashboards and login flows that subscribe to authentication state.
- The API service centralizes HTTP interactions used by auth flows.
- App-level configuration wires the context provider into the React tree.

```mermaid
graph TB
subgraph "Frontend"
A["index.js"] --> B["App.js"]
B --> C["AuthContext.js"]
C --> D["LoginPage.js"]
C --> E["AdminDashboard.js"]
C --> F["DoctorDashboard.js"]
C --> G["AccountantDashboard.js"]
C --> H["PharmacistDashboard.js"]
C --> I["ReceptionistDashboard.js"]
C --> J["api.js"]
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
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- AuthContext: Provides authentication state, setters, and helper methods such as login, logout, and role checks. Consumers subscribe via a custom hook or direct context consumption.
- App: Wraps the application with the AuthProvider so all child components can access authentication state.
- LoginPage: Initiates authentication flow and updates context upon success.
- Role-based Dashboards: Consume context to enforce RBAC and render content based on user roles.
- api: Centralized HTTP client used by auth flows and protected endpoints.

Key responsibilities:
- Global state initialization and persistence strategy.
- Secure updates to authentication state and tokens.
- Role-based guards and navigation decisions.
- Error propagation and user feedback.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The authentication architecture uses React Context to distribute auth state globally. The provider initializes state from storage, exposes actions to update state, and is consumed by pages and services.

```mermaid
sequenceDiagram
participant UI as "UI Components"
participant Provider as "AuthProvider"
participant Context as "AuthContext"
participant API as "api.js"
participant Storage as "Browser Storage"
UI->>Provider : Mount App with Provider
Provider->>Storage : Initialize state (token, user, roles)
Provider-->>Context : Provide {state, login, logout, hasRole}
UI->>Context : Subscribe to auth state
UI->>API : Login request
API-->>Provider : Success response
Provider->>Storage : Persist token/user
Provider-->>Context : Update state
Context-->>UI : Re-render with new auth state
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Detailed Component Analysis

### AuthContext Implementation
AuthContext encapsulates authentication state and operations:
- State fields typically include user identity, roles, and an authentication flag.
- Actions include login, logout, refresh, and role-check helpers.
- Persistence integrates with browser storage to maintain sessions across reloads.
- Cleanup procedures handle token expiration and invalidation.

```mermaid
classDiagram
class AuthContext {
+user
+roles
+isAuthenticated
+login(credentials)
+logout()
+hasRole(role) bool
+refreshSession()
}
class AppProvider {
+children
+setup()
}
class LoginPage {
+handleSubmit()
}
class DashboardPages {
+renderByRole()
}
AppProvider --> AuthContext : "provides"
LoginPage --> AuthContext : "consumes"
DashboardPages --> AuthContext : "consumes"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [App.js](file://frontend/src/App.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Authentication Flow Sequence
The login sequence demonstrates how UI triggers context updates through API calls and storage persistence.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "LoginPage"
participant Context as "AuthContext"
participant API as "api.js"
participant Storage as "Browser Storage"
User->>Page : Enter credentials and submit
Page->>Context : Call login(credentials)
Context->>API : POST /auth/login
API-->>Context : { token, user, roles }
Context->>Storage : Save token and user
Context-->>Page : Update isAuthenticated and user
Page-->>User : Redirect to dashboard based on roles
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

### Role-Based Access Control Flow
RBAC logic determines which dashboard to render based on roles provided by the context.

```mermaid
flowchart TD
Start(["Component Render"]) --> CheckAuth["Check isAuthenticated"]
CheckAuth --> |No| ShowLogin["Redirect to LoginPage"]
CheckAuth --> |Yes| CheckRoles["Evaluate roles"]
CheckRoles --> Admin{"Has admin role?"}
Admin --> |Yes| RenderAdmin["Render AdminDashboard"]
Admin --> |No| Doctor{"Has doctor role?"}
Doctor --> |Yes| RenderDoctor["Render DoctorDashboard"]
Doctor --> |No| Accountant{"Has accountant role?"}
Accountant --> |Yes| RenderAccountant["Render AccountantDashboard"]
Accountant --> |No| Pharmacist{"Has pharmacist role?"}
Pharmacist --> |Yes| RenderPharmacist["Render PharmacistDashboard"]
Pharmacist --> |No| Receptionist{"Has receptionist role?"}
Receptionist --> |Yes| RenderReceptionist["Render ReceptionistDashboard"]
Receptionist --> |No| ShowAccessDenied["Show Access Denied"]
```

**Diagram sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Context Provider Setup and Initialization
- Provider setup occurs at the app root to make auth state available throughout the component tree.
- Initialization reads persisted tokens and user data to restore sessions after page reloads.
- Cleanup procedures invalidate tokens and reset state when necessary.

```mermaid
sequenceDiagram
participant Root as "index.js"
participant App as "App.js"
participant Provider as "AuthProvider"
participant Storage as "Browser Storage"
Root->>App : Wrap with Provider
App->>Provider : Mount Provider
Provider->>Storage : Load token and user
Storage-->>Provider : Persisted values or null
Provider-->>App : Initialized auth state
App-->>Root : Rendered app with context
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Consumer Components and Subscriptions
- LoginPage subscribes to context to trigger login and redirect upon success.
- Dashboard pages subscribe to context to enforce RBAC and conditionally render content.
- Services may use context-derived tokens for authenticated requests.

Best practices:
- Use a custom hook to consume context instead of direct context usage for cleaner subscriptions.
- Memoize derived values to avoid unnecessary re-renders.
- Keep consumer components focused on presentation and delegation to context actions.

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Dependency Analysis
The following diagram shows how components depend on the AuthContext and API service.

```mermaid
graph LR
LoginPage["LoginPage.js"] --> AuthContext["AuthContext.js"]
AdminDashboard["AdminDashboard.js"] --> AuthContext
DoctorDashboard["DoctorDashboard.js"] --> AuthContext
AccountantDashboard["AccountantDashboard.js"] --> AuthContext
PharmacistDashboard["PharmacistDashboard.js"] --> AuthContext
ReceptionistDashboard["ReceptionistDashboard.js"] --> AuthContext
AuthContext --> API["api.js"]
App["App.js"] --> AuthContext
Index["index.js"] --> App
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

## Performance Considerations
- Minimize re-renders:
  - Split context into smaller contexts if state grows large.
  - Use memoization for derived values and selectors.
  - Avoid passing functions that change reference on every render; stabilize callbacks.
- Optimize subscriptions:
  - Prefer custom hooks that select only needed fields.
  - Avoid subscribing to entire context object in heavy components.
- Persistence overhead:
  - Debounce writes to storage; batch updates where possible.
  - Validate and sanitize stored data to prevent expensive parsing.
- Network efficiency:
  - Cache responses and implement retry/backoff for auth endpoints.
  - Use token refresh strategies to reduce redundant logins.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Token not persisting:
  - Verify storage keys and serialization.
  - Ensure cleanup does not inadvertently clear tokens.
- Unauthorized redirects:
  - Confirm roles are correctly assigned and checked.
  - Validate that context updates propagate to consumers.
- Infinite re-renders:
  - Check for unstable function references in context value.
  - Use memoization and stable dependencies.
- API failures:
  - Implement error boundaries and user-friendly messages.
  - Log network errors and token validity checks.

Debugging techniques:
- Add logging around login/logout and role checks.
- Inspect storage contents during runtime.
- Use React DevTools to trace context updates and re-renders.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
The AuthContext-based state management system centralizes authentication state, simplifies session handling, and enables robust role-based access control across the application. By following best practices for provider setup, state updates, and consumer subscriptions, teams can achieve predictable behavior and maintainable code. Optimizing performance and adopting effective debugging strategies further enhance reliability and developer experience.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Migration Strategy: Local to Global State
- Identify local state related to authentication and permissions.
- Extract state into AuthContext and expose actions.
- Replace local setters with context actions.
- Introduce persistence and validation in the provider.
- Gradually migrate dependent components while testing RBAC flows.

[No sources needed since this section provides general guidance]