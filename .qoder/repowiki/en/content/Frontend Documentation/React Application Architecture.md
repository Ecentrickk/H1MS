# React Application Architecture

<cite>
**Referenced Files in This Document**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [package.json](file://frontend/package.json)
- [index.html](file://frontend/public/index.html)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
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
This document explains the React application architecture in H1MS2, focusing on how App.js serves as the main entry point with routing configuration, how index.js initializes the React application, component composition patterns, prop passing strategies, error boundary implementation, lifecycle usage, state management decisions, and performance optimization techniques used throughout the application.

## Project Structure
The frontend follows a feature-based organization:
- src/pages: Role-based dashboards and login page
- src/components: Reusable UI components including layout and WhatsApp integration
- src/context: Global state via React Context (authentication)
- src/services: API client abstraction
- public: Static assets including HTML template

```mermaid
graph TB
A["index.js<br/>React bootstrap"] --> B["App.js<br/>Routing & Layout"]
B --> C["Pages<br/>Login, Dashboards"]
B --> D["Components<br/>Layout, WhatsAppDrawer"]
B --> E["Context<br/>AuthContext"]
B --> F["Services<br/>api.js"]
C --> G["Header.js"]
C --> H["Sidebar.js"]
C --> I["WhatsAppDrawer.js"]
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [package.json](file://frontend/package.json)
- [index.html](file://frontend/public/index.html)

## Core Components
- App.js: Central router and layout shell; composes global providers, navigation, and route-specific pages.
- index.js: Bootstraps React, renders root element, and attaches any global providers or error boundaries.
- AuthContext.js: Provides authentication state and actions across the app via React Context.
- api.js: Encapsulates HTTP requests to the backend services.
- Layout components (Header.js, Sidebar.js): Shared UI chrome for authenticated views.
- WhatsAppDrawer.js: Optional communication drawer integrated into layouts.

Key responsibilities:
- Routing: Define protected routes per role and redirect unauthenticated users.
- State: Manage auth state centrally; pass user/session data via context.
- Services: Centralize API calls and error handling.
- Composition: Compose pages from reusable layout and feature components.

**Section sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

## Architecture Overview
High-level flow:
- index.js mounts the React tree into the DOM.
- App.js sets up routing, global providers, and layout.
- Pages render role-specific dashboards behind authentication checks.
- Context provides auth state globally; services handle API interactions.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Index as "index.js"
participant App as "App.js"
participant Router as "Router"
participant Page as "Page Component"
participant API as "api.js"
participant Backend as "Backend"
Browser->>Index : Load index.html
Index->>Index : Create React root / render
Index->>App : Mount <App />
App->>Router : Configure routes & guards
Router->>Page : Render matched route
Page->>API : Fetch data (auth, resources)
API->>Backend : HTTP request
Backend-->>API : JSON response
API-->>Page : Data or error
Page-->>Router : Render UI
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)

## Detailed Component Analysis

### Bootstrap and Entry Points
- index.js: Initializes React, creates root, renders App, and may attach global error boundary or providers.
- App.js: Defines top-level layout, wraps children with providers (e.g., Auth), and configures routes.

Best practices observed:
- Single source of truth for routing configuration.
- Early authentication guard to protect routes.
- Clear separation between layout and page concerns.

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)

### Routing Structure
- Role-based routes: Login, Admin, Doctor, Accountant, Pharmacist, Receptionist, Unified Patient Profile.
- Protected routes: Redirect unauthenticated users to login; enforce role-based access where needed.
- Layout wrapping: Header and Sidebar applied to authenticated routes.

```mermaid
flowchart TD
Start(["App loads"]) --> Guard{"User authenticated?"}
Guard --> |No| Login["Redirect to LoginPage"]
Guard --> |Yes| Routes["Route by role"]
Routes --> Admin["AdminDashboard"]
Routes --> Doctor["DoctorDashboard"]
Routes --> Accountant["AccountantDashboard"]
Routes --> Pharmacist["PharmacistDashboard"]
Routes --> Receptionist["ReceptionistDashboard"]
Routes --> Patient["UnifiedPatientProfile"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### Authentication and State Management
- AuthContext.js exposes current user/session state and actions (login, logout, refresh).
- Pages consume context to determine visibility and permissions.
- api.js uses tokens from context when making authenticated requests.

```mermaid
classDiagram
class AuthContext {
+user
+isAuthenticated()
+login(credentials)
+logout()
+refreshSession()
}
class LoginPage {
+handleSubmit()
+handleError()
}
class Dashboard {
+fetchData()
+renderProtectedContent()
}
class ApiClient {
+get(url)
+post(url, body)
+setToken(token)
}
LoginPage --> AuthContext : "uses"
Dashboard --> AuthContext : "consumes"
Dashboard --> ApiClient : "calls"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)

### Layout and Composition
- Header.js and Sidebar.js are composed within authenticated routes to provide consistent navigation and branding.
- WhatsAppDrawer.js is conditionally rendered based on user preference or role.

Composition pattern:
- App wraps pages with layout components.
- Pages focus on content and business logic; layout handles chrome.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Error Boundary Implementation
- Wrap the entire app or critical route trees with an error boundary to catch rendering errors.
- Provide fallback UI and logging for debugging.
- Ensure graceful degradation without crashing the whole application.

Recommended placement:
- Around the root in index.js or inside App.js to capture all descendant errors.

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)

### Lifecycle Usage and Data Fetching
- Use effect hooks to fetch data on mount and handle cleanup.
- Debounce or throttle frequent updates where applicable.
- Cache responses at the service layer to avoid redundant network calls.

Patterns:
- Conditional fetching based on auth state.
- Loading and error states managed locally within components.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Performance Optimization Techniques
- Code splitting: Lazy-load heavy pages (dashboards) to reduce initial bundle size.
- Memoization: Use memoized selectors or React.memo for expensive re-renders.
- Stable references: Stabilize props and callbacks to prevent unnecessary re-renders.
- Image and asset optimization: Leverage lazy loading and appropriate formats.
- Network efficiency: Implement caching, retries, and pagination in api.js.

**Section sources**
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
Internal dependencies:
- App depends on routing library, layout components, and context providers.
- Pages depend on AuthContext and api.js for data and auth.
- Layout components are shared across authenticated pages.

External dependencies (typical for this setup):
- React and ReactDOM for UI runtime.
- React Router for navigation.
- Tailwind CSS for styling (via tailwind.config.js).
- Axios or fetch wrapper in api.js for HTTP.

```mermaid
graph LR
App["App.js"] --> Router["React Router"]
App --> Auth["AuthContext.js"]
App --> Layout["Header.js / Sidebar.js"]
Pages["Pages"] --> Auth
Pages --> API["api.js"]
API --> Backend["Backend APIs"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

**Section sources**
- [package.json](file://frontend/package.json)
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Prefer lazy loading for dashboards to minimize initial load time.
- Keep context values stable; split contexts if they grow large.
- Avoid deep prop drilling; use context or state libraries where necessary.
- Optimize images and static assets; leverage CDN if available.
- Monitor network requests; implement caching and retry policies.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Unhandled route errors: Ensure all routes are defined and fallbacks exist.
- Auth failures: Validate token storage and expiration handling in AuthContext.
- API errors: Centralize error handling in api.js with user-friendly messages.
- Rendering crashes: Wrap critical sections with error boundaries and log details.
- Performance regressions: Use profiling tools to identify bottlenecks and apply memoization.

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2’s React frontend follows a clear, modular architecture centered around App.js for routing and layout, index.js for bootstrapping, and context-driven state management. The design emphasizes separation of concerns, role-based access, and performance-conscious patterns such as code splitting and memoization. By adhering to these patterns, the application remains maintainable, scalable, and responsive across diverse user roles.

[No sources needed since this section summarizes without analyzing specific files]