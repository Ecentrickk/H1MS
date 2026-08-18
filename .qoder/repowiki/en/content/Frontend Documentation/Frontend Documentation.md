# Frontend Documentation

<cite>
**Referenced Files in This Document**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)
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
This document provides comprehensive frontend documentation for the H1MS2 React application. It explains the component-based architecture, authentication state management using the Context API, routing structure, service layer pattern for API communication, layout components for consistent UI, and responsive design with Tailwind CSS. It also covers component composition patterns, prop drilling versus context usage, error handling strategies, guidelines for creating new components, integrating with backend APIs, and maintaining consistent styling across the application.

## Project Structure
The frontend is a React application organized by feature and responsibility:
- src/App.js: Application shell and routing configuration
- src/index.js: Entry point that initializes the app and global styles
- src/context/AuthContext.js: Authentication state and actions via React Context
- src/services/api.js: Centralized HTTP client and API calls
- src/components/layout: Reusable layout pieces (Header, Sidebar)
- src/components: Feature-specific UI components (e.g., WhatsAppDrawer)
- src/pages: Route-level components representing dashboards and pages
- tailwind.config.js and postcss.config.js: Styling configuration
- package.json: Dependencies and scripts

```mermaid
graph TB
A["index.js"] --> B["App.js"]
B --> C["AuthContext.js"]
B --> D["api.js"]
B --> E["pages/*"]
E --> F["components/layout/*"]
E --> G["components/*"]
B --> H["tailwind.config.js"]
B --> I["postcss.config.js"]
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [package.json](file://frontend/package.json)

## Core Components
- App Shell and Routing: The root component configures routes and wraps the application with providers (e.g., authentication context). It renders page components based on the current route and applies layout wrappers where appropriate.
- Authentication Context: Provides user session state and login/logout actions globally to avoid prop drilling. Pages and protected routes consume this context to guard access and personalize UI.
- Service Layer: A centralized module encapsulates HTTP requests to the backend. It handles base URLs, headers, token injection, and common error transformations.
- Layout Components: Header and Sidebar provide consistent navigation and branding across pages. They are composed within page layouts or route wrappers.
- Page Components: Each dashboard and special-purpose page (e.g., UnifiedPatientProfile) is a self-contained component that fetches data via the service layer and composes smaller UI components.

Key responsibilities:
- App.js orchestrates routing and provider setup
- AuthContext.js manages auth state and guards
- api.js abstracts network calls
- Layout components ensure consistent chrome
- Pages implement domain logic and compose UI

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

## Architecture Overview
The application follows a layered architecture:
- Presentation Layer: React components (pages and reusable components)
- State Layer: Context API for authentication and shared UI state
- Service Layer: HTTP client abstraction for backend integration
- Styling Layer: Tailwind CSS utilities configured via tailwind.config.js

```mermaid
graph TB
subgraph "Presentation"
P1["LoginPage"]
P2["AdminDashboard"]
P3["DoctorDashboard"]
P4["AccountantDashboard"]
P5["PharmacistDashboard"]
P6["ReceptionistDashboard"]
P7["UnifiedPatientProfile"]
L1["Header"]
L2["Sidebar"]
C1["WhatsAppDrawer"]
end
subgraph "State"
S1["AuthContext"]
end
subgraph "Services"
SV1["api.js"]
end
subgraph "Styling"
T1["Tailwind Config"]
end
P1 --> S1
P2 --> S1
P3 --> S1
P4 --> S1
P5 --> S1
P6 --> S1
P7 --> S1
P2 --> L1
P2 --> L2
P3 --> L1
P3 --> L2
P4 --> L1
P4 --> L2
P5 --> L1
P5 --> L2
P6 --> L1
P6 --> L2
P7 --> L1
P7 --> L2
P1 --> SV1
P2 --> SV1
P3 --> SV1
P4 --> SV1
P5 --> SV1
P6 --> SV1
P7 --> SV1
P1 --> T1
P2 --> T1
P3 --> T1
P4 --> T1
P5 --> T1
P6 --> T1
P7 --> T1
```

**Diagram sources**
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
- [tailwind.config.js](file://frontend/tailwind.config.js)

## Detailed Component Analysis

### Authentication Context (AuthContext)
Purpose:
- Holds authenticated user state and tokens
- Exposes login, logout, and refresh methods
- Provides guards for protected routes

Usage patterns:
- Consume via useContext to read user/session
- Wrap protected routes to redirect unauthenticated users
- Persist session to storage if needed

Error handling:
- Normalize server errors into user-friendly messages
- Clear invalid sessions on 401 responses

```mermaid
flowchart TD
Start(["Component Mount"]) --> CheckAuth["Check Session/Token"]
CheckAuth --> Valid{"Valid Session?"}
Valid --> |Yes| Allow["Allow Access"]
Valid --> |No| Redirect["Redirect to Login"]
Allow --> End(["Render Protected Content"])
Redirect --> End
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Service Layer (api.js)
Purpose:
- Centralizes HTTP requests to the backend
- Injects authentication headers when available
- Handles common error transformations and retries

Responsibilities:
- Base URL configuration
- Request/response interceptors for tokens and errors
- Typed helper functions per resource (e.g., patients, appointments)

Error handling:
- Map HTTP status codes to actionable messages
- Surface network failures and timeouts consistently

```mermaid
sequenceDiagram
participant Page as "Page Component"
participant API as "api.js"
participant Backend as "Backend API"
Page->>API : "fetchPatients()"
API->>API : "Attach Auth Headers"
API->>Backend : "GET /patients"
Backend-->>API : "JSON Response"
API-->>Page : "Normalized Data"
Note over API,Backend : "On error, normalize and throw"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Layout Components (Header, Sidebar)
Purpose:
- Provide consistent top navigation and side navigation across dashboards
- Compose brand elements, user menu, and navigation links

Composition:
- Accept props for active route, user info, and callbacks
- Integrate with AuthContext for user display and logout

Responsive behavior:
- Collapsible sidebar on small screens
- Sticky header with overflow handling

```mermaid
classDiagram
class Header {
+user
+onLogout()
+render()
}
class Sidebar {
+routes
+activeRoute
+toggle()
+render()
}
class LoginPage {
+render()
}
class DashboardPages {
+render()
}
DashboardPages --> Header : "uses"
DashboardPages --> Sidebar : "uses"
LoginPage --> Header : "optional"
```

**Diagram sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### WhatsApp Drawer (WhatsAppDrawer)
Purpose:
- Provides a slide-out panel for quick WhatsApp-related actions
- Integrates with messaging flows from dashboards

Behavior:
- Controlled open/close state
- Renders message templates and send actions

Integration:
- Consumed by relevant dashboards to initiate WhatsApp workflows

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Pages and Dashboards
- LoginPage: Authenticates users and redirects based on role
- AdminDashboard: Aggregates administrative features and metrics
- DoctorDashboard: Clinical workflow components
- AccountantDashboard: Billing and financial operations
- PharmacistDashboard: Pharmacy inventory and dispensing
- ReceptionistDashboard: Patient check-in and scheduling
- UnifiedPatientProfile: Consolidated patient view across modules

Common patterns:
- Use AuthContext to guard routes and show user-specific data
- Call api.js helpers to fetch and mutate resources
- Compose reusable UI fragments (tables, forms, cards)
- Apply Tailwind classes for responsive design

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

## Dependency Analysis
- App.js depends on routing libraries and providers (e.g., AuthContext)
- Pages depend on AuthContext and api.js
- Layout components depend on AuthContext for user state
- All UI components rely on Tailwind CSS utilities

```mermaid
graph LR
App["App.js"] --> Auth["AuthContext.js"]
App --> Routes["Routes"]
Routes --> Pages["Pages/*"]
Pages --> API["api.js"]
Pages --> Layout["Layout/*"]
Layout --> Auth
Pages --> Tailwind["tailwind.config.js"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Memoization: Use React.memo for pure presentational components to prevent unnecessary re-renders
- Code splitting: Lazy-load heavy pages and components to reduce initial bundle size
- Data fetching: Implement caching and pagination in api.js helpers; avoid refetching unchanged data
- Context updates: Keep AuthContext minimal; split large contexts if they cause excessive re-renders
- Network efficiency: Batch requests where possible and debounce search inputs

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Authentication failures: Ensure tokens are attached in api.js headers; clear invalid sessions on 401 responses
- CORS/network errors: Verify backend URL and CORS settings; handle timeouts gracefully
- Routing problems: Confirm route paths and protected route guards; log navigation attempts
- Styling inconsistencies: Validate Tailwind build pipeline; ensure postcss.config.js is correct
- State synchronization: Avoid prop drilling for shared state; prefer context or local state appropriately

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [postcss.config.js](file://frontend/postcss.config.js)

## Conclusion
H1MS2’s frontend follows a clean, modular architecture with React components, Context-based authentication, and a dedicated service layer for API communication. Tailwind CSS ensures consistent, responsive styling. By adhering to the patterns outlined here—centralized services, guarded routes, and composable layouts—you can extend the application reliably and maintain high code quality.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Guidelines for Creating New Components
- Place reusable UI in components/ and feature-specific UI in pages/
- Keep components small and focused; extract repeated logic into hooks or helpers
- Prefer composition over inheritance; use children and render props judiciously
- For shared state, use AuthContext or create a new context if necessary
- Style with Tailwind utilities; avoid inline styles unless dynamic

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Integrating with Backend APIs
- Add new endpoints in api.js with typed helpers
- Handle loading, success, and error states uniformly
- Attach authentication headers and handle token refresh
- Normalize error responses for consistent UI feedback

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Maintaining Consistent Styling
- Define theme tokens and color palettes in tailwind.config.js
- Use utility classes consistently; avoid custom CSS unless necessary
- Validate responsive breakpoints and accessibility contrast
- Run linting and style checks in CI to enforce consistency

**Section sources**
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)