# Layout Components

<cite>
**Referenced Files in This Document**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [index.css](file://frontend/src/index.css)
- [tailwind.config.js](file://frontend/tailwind.config.js)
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
This document explains the layout component system in H1MS2, focusing on the Header and Sidebar components that provide a consistent UI structure across all pages. It covers navigation behavior, user profile display, responsive design patterns, role-based visibility, styling with Tailwind CSS, and accessibility considerations. It also provides guidelines for extending layouts, adding new navigation items, and maintaining responsive principles.

## Project Structure
The layout system is implemented as React components under the frontend source tree:
- Header and Sidebar are located in the layout folder within components.
- App.js composes these layout components to wrap page content.
- AuthContext provides authentication state used by both Header and Sidebar for user profile and role-based visibility.
- Styling is handled via Tailwind CSS, configured in tailwind.config.js and global styles in index.css.

```mermaid
graph TB
subgraph "Frontend"
A["App.js"]
B["components/layout/Header.js"]
C["components/layout/Sidebar.js"]
D["context/AuthContext.js"]
E["index.css"]
F["tailwind.config.js"]
end
A --> B
A --> C
B --> D
C --> D
B --> E
C --> E
B --> F
C --> F
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [index.css](file://frontend/src/index.css)
- [tailwind.config.js](file://frontend/tailwind/config.js)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [index.css](file://frontend/src/index.css)
- [tailwind.config.js](file://frontend/tailwind.config.js)

## Core Components
- Header: Provides top-level navigation, branding, and user profile controls. It responds to viewport changes (e.g., toggling mobile menus) and integrates with routing for navigation.
- Sidebar: Offers persistent navigation with menu groups, icons, labels, and role-based visibility. It supports active states and collapsible behavior on smaller screens.

These components collaborate to deliver a consistent shell around page content, ensuring predictable UX across dashboards and feature pages.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)

## Architecture Overview
At runtime, App.js renders the layout shell composed of Header and Sidebar. The Sidebar contains the main navigation links; clicking a link navigates to the corresponding page. The Header displays contextual actions and user profile information sourced from AuthContext. Both components use Tailwind classes for responsive behavior and styling.

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App.js"
participant Header as "Header.js"
participant Sidebar as "Sidebar.js"
participant Router as "React Router"
participant Auth as "AuthContext.js"
User->>App : Load application
App->>Header : Render header
App->>Sidebar : Render sidebar
Header->>Auth : Read user profile
Sidebar->>Auth : Read roles for visibility
User->>Sidebar : Click navigation item
Sidebar->>Router : Navigate to route
Router-->>App : Update page content
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Detailed Component Analysis

### Header Component
Responsibilities:
- Displays branding and primary navigation shortcuts.
- Shows user profile avatar/name and quick actions (e.g., logout).
- Manages responsive interactions such as opening/closing a mobile menu.
- Integrates with routing for navigation and with AuthContext for user data.

Key behaviors:
- Responsive toggle for mobile navigation using state and media queries via Tailwind utilities.
- Profile section reads current user from AuthContext and exposes actions like logout.
- Keyboard-accessible menu toggles and focus management for accessibility.

Styling approach:
- Uses Tailwind utility classes for spacing, typography, colors, and responsive breakpoints.
- Leverages dark mode tokens if configured in tailwind.config.js.

Accessibility considerations:
- Semantic HTML elements (header, nav, button) with appropriate ARIA attributes.
- Focus indicators and keyboard support for toggling menus and navigating links.

Extensibility guidelines:
- Add new top-level actions by inserting buttons or links into the header’s action area.
- Integrate additional context providers if you need extra user metadata beyond what AuthContext provides.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)

### Sidebar Component
Responsibilities:
- Renders the left-side navigation menu with grouped items.
- Controls visibility based on user roles from AuthContext.
- Highlights the active route and handles navigation clicks.
- Collapses or hides on small screens, often behind a drawer triggered by the Header.

Menu management:
- Menu items are defined as structured entries containing label, icon, route, and optional role filters.
- Active state is computed from the current route to highlight the selected item.
- Role-based filtering ensures only authorized users see specific menu entries.

Navigation patterns:
- Clicking an item triggers routing to the associated path.
- Supports nested sections or collapsible groups if needed.

Responsive behavior:
- On mobile, the sidebar typically becomes a slide-out drawer controlled by a toggle in the Header.
- Uses Tailwind responsive prefixes to adjust layout and visibility.

Accessibility considerations:
- Use semantic list structures (nav/ul/li) with proper aria-current for active items.
- Ensure keyboard navigation through menu items and screen reader announcements.

Extensibility guidelines:
- Add new menu items by appending entries to the menu configuration with required fields.
- Apply role filters to restrict visibility per user type.
- Keep labels concise and ensure icons are descriptive for assistive technologies.

**Section sources**
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)

### Layout Composition in App.js
App.js composes the layout shell:
- Wraps page routes inside Header and Sidebar.
- Ensures consistent spacing and alignment across all pages.
- May include conditional rendering based on authentication state.

Guidelines:
- Keep the layout wrapper minimal to avoid unnecessary re-renders.
- Place route-specific content below the layout shell.

**Section sources**
- [App.js](file://frontend/src/App.js)

## Dependency Analysis
The layout components depend on:
- Routing library for navigation.
- AuthContext for user profile and role data.
- Tailwind CSS for styling and responsive utilities.

```mermaid
graph LR
Header["Header.js"] --> Auth["AuthContext.js"]
Sidebar["Sidebar.js"] --> Auth
Header --> Tailwind["Tailwind CSS"]
Sidebar --> Tailwind
App["App.js"] --> Header
App --> Sidebar
```

**Diagram sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [tailwind.config.js](file://frontend/tailwind.config.js)

## Performance Considerations
- Memoize expensive computations in Header and Sidebar (e.g., filtered menu lists) to prevent unnecessary re-renders.
- Avoid heavy operations in render paths; defer non-critical tasks to effects or callbacks.
- Use Tailwind’s built-in responsive utilities to minimize custom CSS and reduce bundle size.
- Lazy-load route-specific components to improve initial load time.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Navigation not updating: Verify route definitions and ensure Sidebar items map to correct paths.
- Profile not showing: Confirm AuthContext provides user data and that Header reads it correctly.
- Role-based items missing: Check role filters in Sidebar menu configuration and ensure user roles match expected values.
- Mobile menu not toggling: Inspect state handling and ensure Header toggle logic updates Sidebar visibility.
- Styling inconsistencies: Validate Tailwind configuration and ensure global styles in index.css do not override intended utilities.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [index.css](file://frontend/src/index.css)
- [tailwind.config.js](file://frontend/tailwind.config.js)

## Conclusion
The Header and Sidebar components form the backbone of H1MS2’s layout system, delivering consistent navigation, user profile integration, and responsive behavior. By following the extensibility guidelines and adhering to Tailwind CSS and accessibility best practices, developers can maintain a scalable and user-friendly interface across all pages.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Guidelines for Extending Layouts
- Adding new navigation items:
  - Define a new entry in the Sidebar menu configuration with label, icon, route, and optional role filter.
  - Ensure the route exists in App.js and points to the target page component.
- Maintaining responsive design:
  - Use Tailwind responsive prefixes to adapt layouts at different breakpoints.
  - Test on multiple devices to verify mobile drawer behavior and touch targets.
- Accessibility checklist:
  - Use semantic elements and ARIA attributes where necessary.
  - Provide keyboard navigation and visible focus states.
  - Ensure sufficient color contrast and readable typography.

[No sources needed since this section provides general guidance]