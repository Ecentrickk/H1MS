# Development Guide

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [api.js](file://frontend/src/services/api.js)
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
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [package.json](file://frontend/package.json)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)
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
This guide provides comprehensive development documentation for H1MS2, a healthcare management system with a React frontend and Python backend. It covers environment setup, coding standards, testing strategies, debugging techniques, build processes, development workflow, contribution guidelines, and best practices for collaborative development. The goal is to help developers onboard quickly and maintain high code quality while adding features and modifying existing functionality.

## Project Structure
H1MS2 follows a clear separation between the backend (Python) and frontend (React). The backend exposes APIs and services, while the frontend renders dashboards and user interfaces and communicates with the backend via HTTP.

```mermaid
graph TB
subgraph "Frontend"
FE_Index["frontend/src/index.js"]
FE_App["frontend/src/App.js"]
FE_API["frontend/src/services/api.js"]
FE_Auth["frontend/src/context/AuthContext.js"]
FE_Login["frontend/src/pages/LoginPage.js"]
FE_Dashboards["frontend/src/pages/*Dashboard.js"]
FE_Profile["frontend/src/pages/UnifiedPatientProfile.js"]
FE_Layout["frontend/src/components/layout/*"]
FE_WhatsApp["frontend/src/components/WhatsAppDrawer.js"]
FE_Pkg["frontend/package.json"]
FE_Tailwind["frontend/tailwind.config.js"]
FE_PostCSS["frontend/postcss.config.js"]
end
subgraph "Backend"
BE_Main["backend/main.py"]
BE_DB["backend/database.py"]
BE_Services["backend/services/*"]
BE_Req["backend/requirements.txt"]
BE_Test["backend/test_api.py"]
end
FE_Index --> FE_App
FE_App --> FE_API
FE_App --> FE_Auth
FE_App --> FE_Login
FE_App --> FE_Dashboards
FE_App --> FE_Profile
FE_App --> FE_Layout
FE_App --> FE_WhatsApp
FE_API --> BE_Main
FE_Auth --> BE_Main
FE_Login --> BE_Main
FE_Dashboards --> BE_Main
FE_Profile --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_Services
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)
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
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)

## Core Components
- Backend API entrypoint: Defines routes and request handling logic.
- Database module: Manages database connections and queries.
- Services: Specialized modules for PDF generation and WhatsApp messaging.
- Frontend App shell: Initializes routing, context providers, and global state.
- Authentication context: Provides auth state and actions across components.
- Pages: Role-based dashboards and unified patient profile.
- Layout components: Header and Sidebar for consistent UI structure.
- API service layer: Centralizes HTTP requests to the backend.

Key responsibilities:
- Backend main module orchestrates endpoints and delegates to services and database.
- Frontend api.js encapsulates fetch calls and error handling.
- AuthContext manages login state and token storage.
- Dashboards render role-specific views and consume data from the backend.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [App.js](file://frontend/src/App.js)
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

## Architecture Overview
The system uses a client-server architecture where the React frontend communicates with the Python backend over HTTP. Authentication is managed via context and tokens stored on the client. Dashboards are role-based pages that fetch data through a centralized API service.

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "React Frontend"
participant API as "API Service Layer"
participant BE as "Backend API"
participant DB as "Database"
participant SVC as "Services (PDF/WhatsApp)"
User->>FE : Open application
FE->>API : Request protected resource
API->>BE : HTTP GET/POST with auth token
BE->>DB : Query or mutate data
DB-->>BE : Data result
BE->>SVC : Optional processing (e.g., generate PDF)
SVC-->>BE : Processed result
BE-->>API : JSON response
API-->>FE : Parsed data
FE-->>User : Render dashboard/profile
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Backend API Entrypoint
Responsibilities:
- Define routes and handle HTTP methods.
- Validate inputs and return standardized responses.
- Delegate business logic to services and database operations.

Development tips:
- Keep route handlers thin; move complex logic into services.
- Use consistent error formats and status codes.
- Add logging for request tracing and debugging.

Testing:
- Use pytest or unittest to mock dependencies and assert responses.
- Cover happy paths and error scenarios.

**Section sources**
- [main.py](file://backend/main.py)
- [test_api.py](file://backend/test_api.py)

### Database Module
Responsibilities:
- Establish and manage database connections.
- Provide query helpers and transaction utilities.
- Handle connection pooling and retries.

Best practices:
- Use parameterized queries to prevent SQL injection.
- Wrap critical operations in transactions.
- Centralize error handling and logging.

**Section sources**
- [database.py](file://backend/database.py)

### Services: PDF and WhatsApp
Responsibilities:
- pdf_service: Generate PDFs from templates or data.
- whatsapp_service: Send messages via WhatsApp integration.

Guidelines:
- Externalize configuration (API keys, endpoints).
- Implement retry and timeout policies.
- Log errors and expose meaningful messages.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Frontend App Shell
Responsibilities:
- Initialize routing and providers (auth, theme).
- Mount root components and configure global styles.

Conventions:
- Use functional components with hooks.
- Keep global state minimal and colocate local state.
- Organize routes by feature or role.

**Section sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

### Authentication Context
Responsibilities:
- Manage login/logout state and token persistence.
- Provide authenticated state to consumers.
- Intercept requests to attach tokens.

Security considerations:
- Store tokens securely (httpOnly cookies or secure storage).
- Refresh tokens automatically when expired.
- Validate roles before rendering protected routes.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### API Service Layer
Responsibilities:
- Centralize HTTP calls to the backend.
- Handle error parsing and retries.
- Normalize responses for components.

Best practices:
- Use async/await consistently.
- Implement interceptors for auth headers.
- Abstract endpoint URLs and parameters.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Pages: Login and Dashboards
Responsibilities:
- LoginPage: Authenticate users and redirect based on roles.
- Dashboards: Render role-specific views and data tables.
- UnifiedPatientProfile: Display consolidated patient information.

UX guidelines:
- Show loading states during data fetching.
- Provide actionable error messages.
- Ensure accessibility and keyboard navigation.

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

### Layout Components
Responsibilities:
- Header: Top navigation and user controls.
- Sidebar: Navigation menu per role.
- WhatsAppDrawer: Quick access to WhatsApp integrations.

Design patterns:
- Compose layout with slots for content.
- Keep components stateless where possible.
- Use Tailwind classes for consistent styling.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

## Dependency Analysis
Frontend dependencies are managed via npm and configured with Tailwind CSS and PostCSS. Backend dependencies are listed in requirements.txt and installed via pip.

```mermaid
graph LR
FE_Pkg["frontend/package.json"] --> FE_React["React"]
FE_Pkg --> FE_Router["React Router"]
FE_Pkg --> FE_Utils["Axios/Fetch Wrapper"]
FE_Tailwind["frontend/tailwind.config.js"] --> FE_CSS["Tailwind CSS"]
FE_PostCSS["frontend/postcss.config.js"] --> FE_Build["Build Pipeline"]
BE_Req["backend/requirements.txt"] --> BE_FastAPI["FastAPI/Flask"]
BE_Req --> BE_DB["SQLAlchemy/Driver"]
BE_Req --> BE_SVC["PDF/WhatsApp SDKs"]
```

**Diagram sources**
- [package.json](file://frontend/package.json)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)
- [requirements.txt](file://backend/requirements.txt)

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)

## Performance Considerations
- Backend:
  - Use connection pooling and caching for frequent queries.
  - Paginate large datasets and avoid N+1 queries.
  - Profile slow endpoints and optimize hot paths.
- Frontend:
  - Lazy-load routes and components.
  - Debounce search inputs and throttle network requests.
  - Minimize re-renders using memoization and proper state placement.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- CORS errors: Configure backend to allow frontend origins and credentials.
- Authentication failures: Verify token presence and expiration handling.
- Database connectivity: Check credentials, host, and port; ensure service is running.
- Build errors: Clear node_modules and reinstall dependencies; verify Node version.
- Tailwind not applying: Confirm postcss config and class usage.

Debugging techniques:
- Backend: Enable debug logs, use breakpoints, and inspect request payloads.
- Frontend: Use browser dev tools, network tab, and console logs.
- End-to-end: Mock external services and test locally with seed data.

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2’s architecture separates concerns cleanly between frontend and backend, enabling scalable development and maintenance. By following the coding standards, testing strategies, and debugging techniques outlined here, teams can collaborate effectively and deliver robust healthcare management features.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Development Environment Setup
- Prerequisites:
  - Node.js (LTS recommended)
  - Python 3.x
  - Package managers: npm, pip
- Backend setup:
  - Install dependencies from requirements.txt
  - Configure environment variables for database and external services
  - Run the API server locally
- Frontend setup:
  - Install dependencies from package.json
  - Start the development server
  - Configure proxy settings if needed

**Section sources**
- [requirements.txt](file://backend/requirements.txt)
- [package.json](file://frontend/package.json)

### Coding Standards and Conventions
- Backend (Python):
  - Follow PEP 8 style guidelines
  - Use type hints and docstrings
  - Organize code into modules and packages
  - Write unit tests alongside features
- Frontend (React):
  - Use functional components and hooks
  - Adopt consistent naming conventions (camelCase for JS, kebab-case for CSS classes)
  - Keep components small and reusable
  - Use Tailwind utility classes for styling

[No sources needed since this section provides general guidance]

### Testing Strategies and Frameworks
- Backend:
  - Use pytest or unittest for unit and integration tests
  - Mock external services and database interactions
  - Assert status codes and response schemas
- Frontend:
  - Use Jest and React Testing Library for component tests
  - Mock API calls and context providers
  - Test user flows and error states

**Section sources**
- [test_api.py](file://backend/test_api.py)

### Debugging Techniques
- Backend:
  - Print logs and exceptions with context
  - Use interactive debugging sessions
  - Validate input payloads and outputs
- Frontend:
  - Inspect network requests and responses
  - Use debugger statements and breakpoints
  - Monitor state changes and side effects

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Build Process and Development Workflow
- Backend:
  - Run tests before committing
  - Lint and format code
  - Deploy to staging for validation
- Frontend:
  - Build production bundle
  - Optimize assets and enable caching
  - Deploy to CDN or static hosting

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)

### Contribution Guidelines
- Fork the repository and create feature branches
- Follow commit message conventions
- Submit pull requests with descriptions and screenshots
- Ensure all tests pass and code is linted
- Request reviews from maintainers

[No sources needed since this section provides general guidance]

### Adding New Features
- Identify requirements and design endpoints/components
- Implement backend logic and tests
- Create frontend pages and integrate API calls
- Update navigation and permissions as needed
- Document changes and update README if necessary

**Section sources**
- [main.py](file://backend/main.py)
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)

### Modifying Existing Functionality
- Review impact on dependent components
- Update tests to reflect changes
- Perform regression testing
- Communicate breaking changes to the team

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [api.js](file://frontend/src/services/api.js)

### Maintaining Code Quality
- Regularly run linters and formatters
- Enforce code reviews and automated checks
- Refactor technical debt incrementally
- Monitor performance and security vulnerabilities

[No sources needed since this section provides general guidance]

### Examples of Common Development Tasks
- Add a new API endpoint:
  - Define route in backend main module
  - Implement handler and tests
  - Call from frontend API service
- Create a new dashboard page:
  - Add page component under pages directory
  - Integrate with authentication and routing
  - Fetch data via API service and render

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)

### Best Practices for Collaborative Development
- Use issue trackers and project boards
- Write clear commit messages and PR descriptions
- Share knowledge through documentation and demos
- Align on coding standards and review processes

[No sources needed since this section provides general guidance]