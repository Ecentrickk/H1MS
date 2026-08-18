# Routing and Navigation

<cite>
**Referenced Files in This Document**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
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
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document explains the React Router implementation for role-based navigation and protected routes in the Healthcare Management System frontend. It covers routing configuration, dynamic route rendering based on user roles, authentication guards, page component structure, route parameters handling, programmatic navigation patterns, redirect logic, breadcrumb navigation, SEO considerations, lazy loading strategies, and navigation state persistence across sessions.

## Project Structure
The frontend is a standard React application with:
- Entry point and app bootstrap
- Routing setup at the application root
- Authentication context for global auth state
- Role-specific dashboard pages
- Layout components for header and sidebar
- API service layer for backend integration

```mermaid
graph TB
A["index.js"] --> B["App.js"]
B --> C["AuthContext.js"]
B --> D["Pages<br/>Login, Dashboards, Profile"]
B --> E["Layout<br/>Header, Sidebar"]
D --> F["API Service"]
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
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [package.json](file://frontend/package.json)

## Core Components
- App shell and router initialization
- Auth context providing authenticated state and user role
- Protected route wrapper enforcing authentication and role checks
- Page components per role (Admin, Doctor, Accountant, Pharmacist, Receptionist)
- Login page for authentication entry
- Layout components (Header, Sidebar) for consistent UI and navigation

Key responsibilities:
- Centralized routing configuration
- Guarding routes by authentication and role
- Programmatic navigation after login or authorization failures
- Maintaining navigation state via URL and optional session storage

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

## Architecture Overview
The routing architecture centers around a single-page application with React Router. The App component initializes the router and renders layout and pages. Authentication state from the context determines access to protected routes. Role-based dashboards are rendered conditionally based on the authenticated user’s role.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Router as "React Router"
participant App as "App.js"
participant Auth as "AuthContext.js"
participant Guard as "ProtectedRoute"
participant Page as "Role Dashboard / Login"
Browser->>Router : Navigate to "/"
Router->>App : Render App
App->>Auth : Read isAuthenticated, userRole
App->>Router : Define Routes
Router->>Guard : Match "/protected/*"
Guard->>Auth : Check isAuthenticated and role
alt Authorized
Guard-->>Page : Render target page
else Unauthorized
Guard-->>Router : Redirect to "/login"
end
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

## Detailed Component Analysis

### App Shell and Router Configuration
- Initializes React Router and defines top-level routes
- Renders layout wrappers and nested routes for role-based dashboards
- Handles default redirects for unauthenticated users

```mermaid
flowchart TD
Start(["App Mount"]) --> InitRouter["Initialize Router"]
InitRouter --> LoadAuth["Load Auth State"]
LoadAuth --> DefineRoutes["Define Routes"]
DefineRoutes --> RenderLayout["Render Layout"]
RenderLayout --> MatchRoute{"Match Route"}
MatchRoute --> |Public| PublicPage["Public Pages"]
MatchRoute --> |Protected| GuardCheck["ProtectedRoute Guard"]
GuardCheck --> |Authorized| RolePage["Role Dashboard"]
GuardCheck --> |Unauthorized| Redirect["Redirect to /login"]
PublicPage --> End(["Mounted"])
RolePage --> End
Redirect --> End
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [App.js](file://frontend/src/App.js)

### Authentication Context and Guards
- Provides global authentication state (isAuthenticated, userRole)
- Exposes methods to update auth state (e.g., login, logout)
- ProtectedRoute component enforces authentication and role-based access

```mermaid
classDiagram
class AuthContext {
+isAuthenticated : boolean
+userRole : string
+login(credentials) void
+logout() void
}
class ProtectedRoute {
+requiredRoles : string[]
+render(children) JSX
}
class LoginPage {
+handleSubmit(credentials) void
}
class AdminDashboard
class DoctorDashboard
class AccountantDashboard
class PharmacistDashboard
class ReceptionistDashboard
ProtectedRoute --> AuthContext : "reads state"
LoginPage --> AuthContext : "updates state"
AdminDashboard --> AuthContext : "reads role"
DoctorDashboard --> AuthContext : "reads role"
AccountantDashboard --> AuthContext : "reads role"
PharmacistDashboard --> AuthContext : "reads role"
ReceptionistDashboard --> AuthContext : "reads role"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)

### Role-Based Dashboards and Dynamic Rendering
- Each dashboard corresponds to a specific role
- Access controlled via ProtectedRoute with required roles
- Dashboards may render different sections based on role permissions

```mermaid
flowchart TD
Enter["Enter Protected Route"] --> CheckAuth["Check isAuthenticated"]
CheckAuth --> |False| ToLogin["Redirect to /login"]
CheckAuth --> |True| CheckRole["Check userRole vs requiredRoles"]
CheckRole --> |Match| RenderDash["Render Role Dashboard"]
CheckRole --> |No Match| Deny["Deny Access / Redirect"]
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

### Login Flow and Redirect Logic
- Login page authenticates credentials and updates AuthContext
- On success, navigates to the appropriate role-based dashboard
- On failure, displays error messages and remains on login

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "LoginPage"
participant Auth as "AuthContext"
participant Router as "React Router"
participant Guard as "ProtectedRoute"
User->>Login : Submit credentials
Login->>Auth : login(credentials)
Auth-->>Login : Update isAuthenticated, userRole
Login->>Router : navigate("/dashboard")
Router->>Guard : Match protected route
Guard->>Auth : Verify role
Guard-->>Router : Allow or redirect
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Layout Components and Breadcrumb Navigation
- Header and Sidebar provide consistent navigation and branding
- Breadcrumbs can be derived from current route path and labels
- Navigation links use programmatic navigation for seamless transitions

```mermaid
flowchart TD
RouteChange["Route Change"] --> ExtractPath["Extract Path Segments"]
ExtractPath --> MapLabels["Map Segments to Labels"]
MapLabels --> BuildBreadcrumbs["Build Breadcrumb Array"]
BuildBreadcrumbs --> RenderUI["Render Breadcrumbs in Header/Sidebar"]
```

**Diagram sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Route Parameters Handling
- Use dynamic segments in route definitions to capture IDs or slugs
- Access parameters within page components via router hooks
- Validate and sanitize parameters before data fetching

```mermaid
flowchart TD
DefineRoute["Define Route with Params"] --> Match["Match URL to Route"]
Match --> ExtractParams["Extract Params"]
ExtractParams --> FetchData["Fetch Data by ID"]
FetchData --> RenderPage["Render Page with Data"]
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### Programmatic Navigation Patterns
- Use router hooks for navigation after actions (login, form submission)
- Preserve query strings and state when navigating between pages
- Handle errors by redirecting to appropriate fallback pages

```mermaid
sequenceDiagram
participant Action as "User Action"
participant Page as "Page Component"
participant Router as "React Router"
participant Guard as "ProtectedRoute"
Action->>Page : Trigger navigation
Page->>Router : navigate(target, options)
Router->>Guard : Evaluate protection
Guard-->>Router : Allow or redirect
Router-->>Page : Complete navigation
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Dependency Analysis
Routing depends on:
- React Router for declarative routing and navigation
- AuthContext for global authentication state
- Page components for role-specific content
- Layout components for consistent UI and breadcrumbs

```mermaid
graph LR
Router["React Router"] --> App["App.js"]
App --> Auth["AuthContext.js"]
App --> Pages["Role Dashboards & Login"]
Pages --> Layout["Header.js, Sidebar.js"]
Pages --> API["api.js"]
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
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Performance Considerations
- Lazy load heavy page components using dynamic imports to reduce initial bundle size
- Implement code splitting per route where feasible
- Cache frequently accessed data to minimize redundant network requests
- Avoid unnecessary re-renders by memoizing route-matched components
- Use browser history efficiently; avoid deep nesting of protected routes

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Unauthenticated redirect loops: Ensure AuthContext initializes correctly and ProtectedRoute checks both authentication and role
- Incorrect role redirection: Verify requiredRoles arrays match actual user roles
- Parameter parsing errors: Validate route params and handle missing values gracefully
- Navigation not updating: Confirm router hooks are used within routed components
- Breadcrumbs incorrect: Ensure path-to-label mapping aligns with route definitions

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

## Conclusion
The routing system leverages React Router with an authentication context to enforce role-based access control. Protected routes ensure only authorized users access sensitive dashboards. Dynamic route parameters enable flexible page rendering, while programmatic navigation supports smooth user flows. Adopting lazy loading and proper state management enhances performance and maintainability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### SEO Considerations
- Prefer server-side rendering or static generation for critical pages if SEO is required
- Set meaningful titles and meta descriptions per route
- Use canonical URLs to avoid duplicate content
- Ensure accessible navigation landmarks and semantic markup

[No sources needed since this section provides general guidance]

### Lazy Loading Implementation Strategy
- Wrap heavy page components with dynamic imports
- Configure route-level code splitting
- Provide loading indicators during component fetch

[No sources needed since this section provides general guidance]

### Navigation State Persistence Across Sessions
- Persist minimal auth tokens securely (e.g., httpOnly cookies)
- Store non-sensitive navigation preferences in sessionStorage or localStorage
- Rehydrate auth state on app startup from secure storage
- Clear sensitive state on logout

[No sources needed since this section provides general guidance]