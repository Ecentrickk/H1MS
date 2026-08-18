# Technology Stack

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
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

## Introduction
This document describes the technology stack for H1MS2, covering frontend and backend technologies, their roles, compatibility requirements, and integration points. It focuses on React-based UI with Tailwind CSS styling and Context API for state management on the frontend, and a Python web framework with an ORM, service layer, and external integrations (WhatsApp API and PDF generation) on the backend. Performance considerations and alternatives are included to guide future improvements.

## Project Structure
The project is organized into two primary directories:
- backend: Python application with services for PDF generation and WhatsApp messaging, database configuration, and dependency definitions.
- frontend: React application with componentized pages, layout components, context-based authentication state, and Tailwind CSS styling.

```mermaid
graph TB
subgraph "Frontend"
FE_App["App.js"]
FE_Index["index.js"]
FE_Context["context/AuthContext.js"]
FE_API["services/api.js"]
FE_Header["components/layout/Header.js"]
FE_Sidebar["components/layout/Sidebar.js"]
FE_WA_Drawer["components/WhatsAppDrawer.js"]
FE_Pages["pages/* (Dashboards, Login, UnifiedPatientProfile)"]
end
subgraph "Backend"
BE_Main["main.py"]
BE_DB["database.py"]
BE_PDF["services/pdf_service.py"]
BE_WA["services/whatsapp_service.py"]
BE_Req["requirements.txt"]
end
FE_App --> FE_Context
FE_App --> FE_API
FE_App --> FE_Header
FE_App --> FE_Sidebar
FE_App --> FE_Pages
FE_Pages --> FE_API
FE_WA_Drawer --> FE_API
FE_API --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_PDF
BE_Main --> BE_WA
```

**Diagram sources**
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
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [package.json](file://frontend/package.json)
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)
- [requirements.txt](file://backend/requirements.txt)

## Core Components
- Frontend Framework: React-based application with component-driven architecture.
- Styling: Tailwind CSS for utility-first styling with PostCSS processing.
- State Management: Context API for global state such as authentication.
- API Integration: Centralized HTTP client module for backend communication.
- Backend Web Framework: Python-based server exposing APIs consumed by the frontend.
- Database ORM: Configured via a dedicated module for data access patterns.
- Services: Modular services for PDF generation and WhatsApp messaging.

Key files:
- Frontend entry and app shell: [index.js](file://frontend/src/index.js), [App.js](file://frontend/src/App.js)
- Authentication context: [AuthContext.js](file://frontend/src/context/AuthContext.js)
- API client: [api.js](file://frontend/src/services/api.js)
- Layout components: [Header.js](file://frontend/src/components/layout/Header.js), [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- Feature components: [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- Pages: [LoginPage.js](file://frontend/src/pages/LoginPage.js), dashboards, and [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- Backend main: [main.py](file://backend/main.py)
- Database config: [database.py](file://backend/database.py)
- Services: [pdf_service.py](file://backend/services/pdf_service.py), [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- Dependencies: [requirements.txt](file://backend/requirements.txt), [package.json](file://frontend/package.json)

**Section sources**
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
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
- [package.json](file://frontend/package.json)

## Architecture Overview
H1MS2 follows a typical SPA + API architecture:
- The React frontend renders user interfaces and manages local state using Context API.
- The frontend communicates with the Python backend via HTTP endpoints defined in the main application file.
- Backend routes delegate to service modules for specialized tasks like PDF generation and WhatsApp messaging.
- Data persistence is handled through an ORM configured in the database module.

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "React App (App.js)"
participant API as "API Client (api.js)"
participant BE as "Python Server (main.py)"
participant SvcPDF as "PDF Service (pdf_service.py)"
participant SvcWA as "WhatsApp Service (whatsapp_service.py)"
participant DB as "Database (database.py)"
User->>FE : Interact with UI
FE->>API : Call endpoint (e.g., login, fetch data)
API->>BE : HTTP request
BE->>DB : Query/Update records
BE-->>API : JSON response
API-->>FE : Render state/data
Note over FE,BE : Auth flow uses Context API to persist session state
User->>FE : Generate report
FE->>API : Request PDF generation
API->>BE : POST /generate-pdf
BE->>SvcPDF : Build PDF content
SvcPDF-->>BE : PDF bytes
BE-->>API : Return PDF stream
API-->>FE : Download PDF
User->>FE : Send message
FE->>API : Request WhatsApp send
API->>BE : POST /send-whatsapp
BE->>SvcWA : Send via WhatsApp API
SvcWA-->>BE : Delivery status
BE-->>API : Status response
API-->>FE : Update UI
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Frontend: React Application
- Entry point initializes the React tree and integrates providers for global state.
- App component composes layout and page components.
- Context API provides authentication state across components.
- API client centralizes HTTP requests and error handling.
- Layout components (Header, Sidebar) provide consistent structure.
- Page components implement role-specific dashboards and shared features like Unified Patient Profile.
- WhatsAppDrawer integrates messaging actions within the UI.

```mermaid
classDiagram
class App {
+render()
+setupProviders()
}
class AuthContext {
+state
+actions
+Provider
}
class ApiClient {
+request(method, url, payload)
+handleErrors(response)
}
class Header {
+render()
}
class Sidebar {
+render()
}
class WhatsAppDrawer {
+open()
+close()
+sendMessage(phone, text)
}
class LoginPage {
+handleSubmit(credentials)
}
class Dashboards {
+AdminDashboard()
+DoctorDashboard()
+AccountantDashboard()
+PharmacistDashboard()
+ReceptionistDashboard()
}
class UnifiedPatientProfile {
+loadPatient(id)
+render()
}
App --> AuthContext : "uses Provider"
App --> Header : "includes"
App --> Sidebar : "includes"
App --> Dashboards : "routes to"
App --> UnifiedPatientProfile : "routes to"
LoginPage --> ApiClient : "calls"
Dashboards --> ApiClient : "calls"
UnifiedPatientProfile --> ApiClient : "calls"
WhatsAppDrawer --> ApiClient : "calls"
```

**Diagram sources**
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

**Section sources**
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

### Frontend: Styling with Tailwind CSS
- Tailwind CSS is configured via its config file and processed through PostCSS.
- Utility classes enable rapid UI development without custom CSS bloat.
- PostCSS config ensures compatibility with build tools and plugins.

**Section sources**
- [tailwind.config.js](file://frontend/tailwind.config.js)
- [postcss.config.js](file://frontend/postcss.config.js)

### Backend: Python Web Framework and Routing
- The main application file defines HTTP endpoints that serve the API consumed by the frontend.
- Routes typically handle authentication, data retrieval, PDF generation, and WhatsApp messaging.
- Error handling and validation should be centralized for consistency.

**Section sources**
- [main.py](file://backend/main.py)

### Backend: Database ORM Configuration
- The database module configures connection settings and ORM initialization.
- Models and queries are abstracted behind this module to maintain clean separation.
- Connection pooling and transaction management can improve performance under load.

**Section sources**
- [database.py](file://backend/database.py)

### Backend: PDF Generation Service
- The PDF service encapsulates logic for building and returning PDF documents.
- It may use libraries for template rendering and binary output streaming.
- Caching generated PDFs can reduce repeated computation.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### Backend: WhatsApp Messaging Service
- The WhatsApp service handles outbound messages via an external API.
- It should manage rate limits, retries, and delivery statuses.
- Secure storage of credentials and tokens is essential.

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Dependency Management
- Frontend dependencies are declared in package.json, including React, Tailwind CSS, and PostCSS.
- Backend dependencies are listed in requirements.txt, specifying Python packages for the web framework, ORM, and integrations.

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)

## Dependency Analysis
The following diagram illustrates key dependencies between frontend and backend modules.

```mermaid
graph LR
FE_Index["index.js"] --> FE_App["App.js"]
FE_App --> FE_Context["AuthContext.js"]
FE_App --> FE_API["api.js"]
FE_App --> FE_Header["Header.js"]
FE_App --> FE_Sidebar["Sidebar.js"]
FE_Pages["Pages (Dashboards, Login, UnifiedPatientProfile)"] --> FE_API
FE_WA_Drawer["WhatsAppDrawer.js"] --> FE_API
FE_API --> BE_Main["main.py"]
BE_Main --> BE_DB["database.py"]
BE_Main --> BE_PDF["pdf_service.py"]
BE_Main --> BE_WA["whatsapp_service.py"]
```

**Diagram sources**
- [index.js](file://frontend/src/index.js)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [package.json](file://frontend/package.json)
- [requirements.txt](file://backend/requirements.txt)

## Performance Considerations
- Frontend
  - Use code splitting and lazy loading for heavy pages to reduce initial bundle size.
  - Memoize expensive computations and avoid unnecessary re-renders in React components.
  - Optimize Tailwind usage by purging unused styles in production builds.
  - Cache API responses where appropriate to minimize network calls.
- Backend
  - Implement caching for frequently accessed data and generated PDFs.
  - Use connection pooling for database operations and optimize queries.
  - Rate-limit and queue WhatsApp messages to handle bursts gracefully.
  - Stream large payloads (like PDFs) to reduce memory pressure.
- Alternatives
  - Frontend state: Consider Redux or Zustand if Context becomes insufficient for complex state.
  - Styling: Consider CSS-in-JS or component libraries if Tailwind constraints arise.
  - Backend framework: Consider FastAPI for async capabilities if concurrency needs increase.
  - ORM: Consider SQLAlchemy or Django ORM depending on ecosystem preferences.
  - PDF generation: Consider alternative libraries based on template complexity and performance needs.
  - WhatsApp integration: Evaluate official SDKs vs third-party providers for reliability and cost.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Frontend
  - Verify environment variables and API base URLs in the API client.
  - Check browser console for network errors and CORS issues when calling backend endpoints.
  - Ensure Tailwind classes compile correctly; inspect PostCSS configuration.
- Backend
  - Validate dependency versions in requirements.txt to avoid runtime incompatibilities.
  - Inspect logs from the web framework for route mismatches and unhandled exceptions.
  - Confirm database connectivity and migration status before running the application.
  - For WhatsApp messaging, verify credentials, phone number formatting, and API quotas.
  - For PDF generation, check template paths and library availability.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [requirements.txt](file://backend/requirements.txt)

## Conclusion
H1MS2 leverages a modern React frontend with Tailwind CSS and Context API for efficient UI development, paired with a Python backend providing robust API endpoints, ORM-backed data access, and specialized services for PDF generation and WhatsApp messaging. The modular architecture supports scalability and maintainability. Future enhancements can focus on performance optimizations, caching strategies, and exploring alternative technologies aligned with evolving requirements.

[No sources needed since this section summarizes without analyzing specific files]