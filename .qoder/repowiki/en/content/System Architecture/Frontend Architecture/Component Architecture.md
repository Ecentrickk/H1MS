# Component Architecture

<cite>
**Referenced Files in This Document**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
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
This document explains the React component architecture with a focus on hierarchical structure and composition patterns. It covers layout components that provide consistent UI structure (Header, Sidebar), specialized functionality components (WhatsAppDrawer), component props interfaces, state management within components, and communication patterns between parent and child components. It also includes examples of reusability, strategies to avoid prop drilling, event handling patterns, lifecycle considerations, performance optimization through memoization, and best practices for organization and naming conventions.

## Project Structure
The frontend is organized into feature-oriented directories:
- components: reusable UI pieces, including layout and specialized features
- context: global state via React Context
- pages: route-level screens
- services: API integration layer

```mermaid
graph TB
A["index.js"] --> B["App.js"]
B --> C["components/layout/Header.js"]
B --> D["components/layout/Sidebar.js"]
B --> E["components/WhatsAppDrawer.js"]
B --> F["pages/*"]
B --> G["context/AuthContext.js"]
B --> H["services/api.js"]
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)

## Core Components
- Layout components: Header and Sidebar establish the application shell and navigation structure. They are designed to be reused across all pages.
- Specialized component: WhatsAppDrawer encapsulates WhatsApp-specific interactions and UI.
- Global state: AuthContext provides authentication-related data and actions to avoid prop drilling.
- Services: api.js centralizes HTTP requests used by components and pages.

Key responsibilities:
- Header: renders top-level branding, user info, and global actions.
- Sidebar: renders navigation links and active state.
- WhatsAppDrawer: manages drawer visibility and WhatsApp-related operations.
- App: composes layout and routes, wires up context providers.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)

## Architecture Overview
The application follows a container/presentational pattern with clear separation:
- App orchestrates layout and routing.
- Layout components render structural UI and accept minimal props.
- Feature components like WhatsAppDrawer manage local state and expose callbacks.
- Context provides shared state without prop drilling.
- Services abstract network calls.

```mermaid
graph TB
subgraph "Shell"
APP["App.js"]
HEADER["Header.js"]
SIDEBAR["Sidebar.js"]
end
subgraph "Feature"
DRAWER["WhatsAppDrawer.js"]
end
subgraph "State"
AUTHCTX["AuthContext.js"]
end
subgraph "Data"
API["api.js"]
end
APP --> HEADER
APP --> SIDEBAR
APP --> DRAWER
APP --> AUTHCTX
DRAWER --> API
HEADER --> AUTHCTX
SIDEBAR --> AUTHCTX
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Detailed Component Analysis

### Layout Components: Header and Sidebar
These components provide consistent UI scaffolding. They typically receive:
- Navigation state or handlers from parent
- User/session information from context
- Theme or layout toggles if applicable

Communication patterns:
- Parent passes callbacks for events (e.g., logout, menu toggle).
- Child components emit events via props callbacks rather than direct mutations.
- Shared user data is consumed via context to avoid prop drilling.

Lifecycle and behavior:
- Functional components use hooks for side effects and subscriptions.
- Event listeners are attached and cleaned up in effect hooks.

Reusability:
- Both components are generic and do not depend on page-specific logic.
- Props are kept minimal and typed via PropTypes or TypeScript equivalents.

Best practices:
- Keep layout components pure where possible; derive UI from props and context.
- Avoid business logic inside layout components.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Specialized Component: WhatsAppDrawer
Responsibilities:
- Manage drawer open/close state locally.
- Handle WhatsApp-specific actions (e.g., sending messages, fetching contacts).
- Expose controlled props for visibility and callbacks for actions.

Props interface (conceptual):
- isOpen: boolean controlling visibility
- onClose: callback invoked when closing
- onSend: callback invoked when sending a message
- initialMessage: optional default text

State management:
- Local state for input fields and loading/error flags.
- Effects to subscribe to external changes (e.g., selected contact).

Event handling:
- Controlled inputs update local state.
- Submit triggers API call via service layer and updates state accordingly.

```mermaid
sequenceDiagram
participant Parent as "Parent Page"
participant Drawer as "WhatsAppDrawer.js"
participant API as "api.js"
Parent->>Drawer : set isOpen=true
Drawer->>Drawer : validate inputs
Drawer->>API : sendWhatsApp(payload)
API-->>Drawer : response {success, error}
Drawer->>Drawer : update state (loading/success/error)
Drawer-->>Parent : onSend(result)
Parent->>Drawer : set isOpen=false
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

### Context and State Management: AuthContext
Purpose:
- Provide authenticated user data and actions globally.
- Reduce prop drilling for auth-related props across layout and feature components.

Usage patterns:
- Wrap application with provider at the root.
- Consume via useContext hook in any descendant component.
- Actions mutate context state and trigger re-renders only where needed.

Integration points:
- Header displays user info and logout action.
- Sidebar may guard routes based on roles.
- Pages and drawers can check auth status before performing actions.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

### Service Layer: api.js
Responsibilities:
- Centralize HTTP requests using fetch or axios.
- Normalize error responses and handle retries if necessary.
- Provide typed functions for domain operations (e.g., sendWhatsApp).

Integration:
- Components import service functions and pass payloads.
- Error states are surfaced back to components via promises or callbacks.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Application Shell: App.js
Responsibilities:
- Compose layout and routes.
- Provide context providers.
- Wire up global state and theme settings.

Composition:
- Renders Header and Sidebar around page content.
- Conditionally renders drawers or modals based on state.

**Section sources**
- [App.js](file://frontend/src/App.js)

## Dependency Analysis
Component dependencies reflect a clean separation of concerns:
- Layout components depend on context for user data and minimal props for behavior.
- Feature components depend on services for data operations and local state for UI.
- App coordinates providers and layout composition.

```mermaid
graph LR
APP["App.js"] --> HEADER["Header.js"]
APP --> SIDEBAR["Sidebar.js"]
APP --> DRAWER["WhatsAppDrawer.js"]
HEADER --> AUTHCTX["AuthContext.js"]
SIDEBAR --> AUTHCTX
DRAWER --> API["api.js"]
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Memoization:
  - Use React.memo for presentational components to prevent unnecessary re-renders.
  - Wrap expensive computations with useMemo and stabilize callbacks with useCallback.
- State colocation:
  - Keep UI state close to where it’s used (e.g., drawer inputs).
  - Lift only necessary state to parents; prefer context for truly global data.
- Rendering optimization:
  - Split large components into smaller ones to limit re-render scope.
  - Avoid heavy work in render; defer to effects or background tasks.
- Network efficiency:
  - Cache API responses where appropriate.
  - Debounce search inputs and throttle frequent events.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Drawer not closing:
  - Ensure onClose is wired correctly and no other state prevents closure.
  - Check event propagation and modal stacking.
- Auth state inconsistencies:
  - Verify provider placement and that consumers are descendants.
  - Confirm async login flows update context consistently.
- API errors not surfaced:
  - Validate error handling in api.js and ensure components read error states.
  - Log request/response payloads during development.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
The component architecture emphasizes clear hierarchy, composition, and separation of concerns. Layout components provide a stable shell, while specialized components encapsulate domain-specific behavior. Context minimizes prop drilling, and the service layer centralizes data access. Following the outlined best practices ensures maintainable, performant, and scalable React code.

[No sources needed since this section summarizes without analyzing specific files]