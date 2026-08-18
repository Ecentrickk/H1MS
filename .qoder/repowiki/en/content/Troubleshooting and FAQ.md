# Troubleshooting and FAQ

<cite>
**Referenced Files in This Document**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [backend/test_api.py](file://backend/test_api.py)
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/src/pages/LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [frontend/src/context/AuthContext.js](file://frontend/src/context/AuthContext.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [frontend/public/index.html](file://frontend/public/index.html)
</cite>

## Table of Contents
1. Introduction
2. Project Structure
3. Core Components
4. Architecture Overview
5. Detailed Component Analysis
6. Dependency Analysis
7. Performance Considerations
8. Troubleshooting Guide
9. Conclusion
10. Appendices

## Introduction
This document provides comprehensive troubleshooting guidance for the H1MS2 Healthcare Management System across setup, development, and production environments. It covers common issues, performance optimization tips, security best practices, maintenance procedures, frequently asked questions about configuration and user management, and diagnostic strategies including logging and debugging approaches. The goal is to help developers and operators quickly identify and resolve problems while maintaining system reliability and security.

## Project Structure
H1MS2 is a full-stack application with a Python backend and a React frontend:
- Backend (Python): API server, database integration, PDF generation, and WhatsApp messaging services.
- Frontend (React): Role-based dashboards, authentication context, and API client utilities.

```mermaid
graph TB
subgraph "Frontend"
FE_Index["index.js"]
FE_App["App.js"]
FE_Login["LoginPage.js"]
FE_AuthCtx["AuthContext.js"]
FE_Api["services/api.js"]
FE_HTML["public/index.html"]
end
subgraph "Backend"
BE_Main["main.py"]
BE_DB["database.py"]
BE_Req["requirements.txt"]
BE_PDF["services/pdf_service.py"]
BE_WA["services/whatsapp_service.py"]
BE_Test["test_api.py"]
end
FE_Index --> FE_App
FE_App --> FE_Login
FE_App --> FE_AuthCtx
FE_App --> FE_Api
FE_HTML --> FE_Index
FE_Api --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_PDF
BE_Main --> BE_WA
BE_Test --> BE_Main
```

**Diagram sources**
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/pages/LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [frontend/src/context/AuthContext.js](file://frontend/src/context/AuthContext.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [frontend/public/index.html](file://frontend/public/index.html)
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [backend/test_api.py](file://backend/test_api.py)

**Section sources**
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/src/App.js](file://frontend/src/App.js)
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)

## Core Components
- Backend API Server: Central entry point handling HTTP requests, routing, and orchestration of services.
- Database Layer: Manages connections and queries for persistent data.
- Services:
  - PDF Service: Generates documents as needed by the system.
  - WhatsApp Service: Integrates messaging for notifications or communications.
- Frontend Application: React app providing role-based dashboards and authentication flows.
- Authentication Context: Manages user session state and access control on the frontend.
- API Client: Encapsulates calls to the backend endpoints.

Key responsibilities and interactions are reflected in the architecture diagram above.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/context/AuthContext.js](file://frontend/src/context/AuthContext.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)

## Architecture Overview
The system follows a typical client-server pattern:
- The React frontend renders UI components and manages authentication state via a context provider.
- The frontend communicates with the backend through an API client that handles request/response processing.
- The backend exposes REST endpoints, interacts with the database, and delegates specialized tasks to service modules (PDF and WhatsApp).

```mermaid
sequenceDiagram
participant User as "User Browser"
participant FE as "React App"
participant API as "API Client"
participant BE as "Backend API"
participant DB as "Database"
participant PDF as "PDF Service"
participant WA as "WhatsApp Service"
User->>FE : Open Login Page
FE->>API : POST /auth/login
API-->>BE : Forward login request
BE->>DB : Validate credentials
DB-->>BE : User record
BE-->>API : Auth token
API-->>FE : Token + user info
FE->>FE : Store session in AuthContext
User->>FE : Request Patient Profile
FE->>API : GET /patients/{id}
API-->>BE : Forward request
BE->>DB : Fetch patient data
DB-->>BE : Data
BE-->>API : Response
API-->>FE : JSON payload
FE->>FE : Render UnifiedPatientProfile
User->>FE : Generate Report
FE->>API : POST /reports/generate
API-->>BE : Forward request
BE->>PDF : Generate PDF
PDF-->>BE : PDF bytes
BE-->>API : Download link
API-->>FE : Link
FE->>User : Open PDF
```

**Diagram sources**
- [frontend/src/pages/LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [frontend/src/context/AuthContext.js](file://frontend/src/context/AuthContext.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Backend API Server
- Responsibilities:
  - Define routes and handle HTTP requests.
  - Coordinate database operations and service calls.
  - Manage error responses and logging.
- Common Issues:
  - Port conflicts or misconfigured host binding.
  - Missing environment variables for secrets or external integrations.
  - Unhandled exceptions causing 500 errors.
- Diagnostics:
  - Check server logs for stack traces.
  - Validate route definitions and middleware order.
  - Use health-check endpoints if available.

**Section sources**
- [backend/main.py](file://backend/main.py)

### Database Layer
- Responsibilities:
  - Establish and manage database connections.
  - Execute queries and transactions.
  - Handle connection pooling and retries.
- Common Issues:
  - Connection timeouts or pool exhaustion.
  - Schema mismatches after migrations.
  - Incorrect credentials or network connectivity.
- Diagnostics:
  - Inspect connection strings and environment variables.
  - Monitor query execution times and slow logs.
  - Verify schema versions and migration status.

**Section sources**
- [backend/database.py](file://backend/database.py)

### PDF Service
- Responsibilities:
  - Generate PDFs from templates or data.
  - Stream or save generated files.
- Common Issues:
  - Missing dependencies or fonts.
  - Memory spikes when generating large documents.
  - Template rendering errors.
- Diagnostics:
  - Validate template inputs and data structures.
  - Monitor memory usage during generation.
  - Ensure required libraries are installed per requirements.

**Section sources**
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/requirements.txt](file://backend/requirements.txt)

### WhatsApp Service
- Responsibilities:
  - Send messages via WhatsApp API.
  - Handle rate limits and delivery statuses.
- Common Issues:
  - Invalid phone numbers or formatting.
  - API key misconfiguration or quota exceeded.
  - Network failures or timeouts.
- Diagnostics:
  - Validate recipient numbers and message payloads.
  - Check API keys and quotas.
  - Log retry attempts and error codes.

**Section sources**
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Frontend Application
- Responsibilities:
  - Render role-based dashboards and pages.
  - Manage authentication state and navigation.
  - Communicate with backend via API client.
- Common Issues:
  - Build failures due to missing dependencies.
  - CORS errors when calling backend.
  - State synchronization problems in AuthContext.
- Diagnostics:
  - Clear node_modules and reinstall dependencies.
  - Verify proxy settings and CORS policies.
  - Inspect browser console and network tab for errors.

**Section sources**
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/src/pages/LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [frontend/src/context/AuthContext.js](file://frontend/src/context/AuthContext.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [frontend/public/index.html](file://frontend/public/index.html)

### API Client
- Responsibilities:
  - Wrap HTTP requests to backend endpoints.
  - Handle headers, tokens, and error responses.
- Common Issues:
  - Incorrect base URL or path prefixes.
  - Missing authorization headers.
  - Inconsistent error handling between frontend and backend.
- Diagnostics:
  - Log outgoing requests and incoming responses.
  - Validate token presence and expiration.
  - Test endpoints using curl or Postman.

**Section sources**
- [frontend/src/services/api.js](file://frontend/src/services/api.js)

## Dependency Analysis
- Backend Dependencies:
  - Defined in requirements.txt; ensure all packages are installed and compatible.
  - External integrations (PDF, WhatsApp) require additional libraries and credentials.
- Frontend Dependencies:
  - Managed by package.json; verify Node.js version compatibility.
  - Tailwind CSS and PostCSS configurations must be present for styling.

```mermaid
graph LR
FE_Pkg["frontend/package.json"] --> FE_Deps["Node Modules"]
FE_Index["frontend/src/index.js"] --> FE_App["frontend/src/App.js"]
FE_App --> FE_Api["frontend/src/services/api.js"]
FE_Api --> BE_Main["backend/main.py"]
BE_Main --> BE_DB["backend/database.py"]
BE_Main --> BE_PDF["backend/services/pdf_service.py"]
BE_Main --> BE_WA["backend/services/whatsapp_service.py"]
BE_Req["backend/requirements.txt"] --> BE_Main
```

**Diagram sources**
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [backend/requirements.txt](file://backend/requirements.txt)

**Section sources**
- [frontend/package.json](file://frontend/package.json)
- [backend/requirements.txt](file://backend/requirements.txt)

## Performance Considerations
- Backend:
  - Enable connection pooling and tune pool sizes based on workload.
  - Cache frequent reads where appropriate to reduce database load.
  - Optimize PDF generation by streaming large files and avoiding synchronous blocking.
  - Implement rate limiting for external APIs like WhatsApp.
- Frontend:
  - Minimize bundle size and enable code splitting for large dashboards.
  - Debounce search inputs and paginate lists to reduce network traffic.
  - Use efficient state updates in AuthContext to avoid unnecessary re-renders.
- General:
  - Monitor CPU, memory, and I/O metrics in production.
  - Use profiling tools to identify bottlenecks in hot paths.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### Setup and Installation
- Backend Environment:
  - Ensure Python version matches project requirements.
  - Install dependencies from requirements.txt and verify no conflicts.
  - Configure environment variables for database, secrets, and third-party services.
- Frontend Environment:
  - Install Node.js version specified in package.json engines.
  - Run dependency installation and build commands; clear caches if needed.
  - Verify Tailwind and PostCSS configurations are correct.

Common Symptoms:
- ImportError or ModuleNotFoundError on backend startup.
- npm install fails or builds crash due to incompatible Node version.
- CORS errors when frontend calls backend.

Resolutions:
- Reinstall dependencies in isolated virtual environments.
- Pin exact versions in requirements.txt and package.json.
- Configure CORS on backend and set correct proxy/base URLs on frontend.

**Section sources**
- [backend/requirements.txt](file://backend/requirements.txt)
- [frontend/package.json](file://frontend/package.json)

### Authentication and Authorization
- Symptom: Users cannot log in or sessions expire unexpectedly.
- Causes:
  - Misconfigured JWT secret or token expiration.
  - Missing or incorrect Authorization headers.
  - AuthContext not persisting state correctly.
- Resolutions:
  - Validate secrets and token lifetimes.
  - Ensure API client attaches tokens to every request.
  - Debug AuthContext state transitions and persistence logic.

**Section sources**
- [frontend/src/context/AuthContext.js](file://frontend/src/context/AuthContext.js)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [frontend/src/pages/LoginPage.js](file://frontend/src/pages/LoginPage.js)

### Database Connectivity
- Symptom: Queries fail or time out.
- Causes:
  - Wrong connection string or credentials.
  - Network firewall blocking database port.
  - Pool exhaustion under high concurrency.
- Resolutions:
  - Verify environment variables and network reachability.
  - Increase pool size and implement retry logic.
  - Review slow query logs and optimize SQL statements.

**Section sources**
- [backend/database.py](file://backend/database.py)

### PDF Generation
- Symptom: PDF generation fails or produces blank pages.
- Causes:
  - Missing fonts or libraries.
  - Invalid template data or malformed input.
  - Memory constraints during generation.
- Resolutions:
  - Install required dependencies listed in requirements.txt.
  - Validate input data and template structure.
  - Stream output and monitor memory usage.

**Section sources**
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/requirements.txt](file://backend/requirements.txt)

### WhatsApp Messaging
- Symptom: Messages not sent or delivery failures.
- Causes:
  - Invalid phone number format.
  - API key misconfiguration or quota exceeded.
  - Network timeouts or rate limiting.
- Resolutions:
  - Normalize phone numbers and validate payloads.
  - Check API keys, quotas, and retry policies.
  - Implement exponential backoff and circuit breakers.

**Section sources**
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Frontend Build and Runtime Errors
- Symptom: Build fails or runtime crashes.
- Causes:
  - Missing dependencies or incorrect Node version.
  - Tailwind/PostCSS misconfiguration.
  - Incorrect API base URL or CORS policy.
- Resolutions:
  - Clean node_modules and reinstall dependencies.
  - Validate configuration files and environment variables.
  - Set up local proxy or adjust CORS settings on backend.

**Section sources**
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/services/api.js](file://frontend/src/services/api.js)
- [frontend/public/index.html](file://frontend/public/index.html)

### Testing and Validation
- Use test_api.py to validate core endpoints and integration points.
- Simulate user flows and edge cases to uncover hidden bugs.
- Automate tests in CI pipelines to catch regressions early.

**Section sources**
- [backend/test_api.py](file://backend/test_api.py)

## Conclusion
This troubleshooting guide consolidates common issues and resolutions across the H1MS2 system’s backend and frontend layers. By following the diagnostic steps, applying performance optimizations, and adhering to security best practices, teams can maintain a reliable and secure healthcare management platform. For recurring problems, leverage logging, monitoring, and automated testing to accelerate resolution and prevent future incidents.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Frequently Asked Questions
- How do I configure environment variables?
  - Set database URLs, secrets, and third-party API keys in your environment before starting services.
- Why am I seeing CORS errors?
  - Ensure the backend allows the frontend origin and that the API client sends correct headers.
- How can I debug authentication issues?
  - Inspect token storage, expiration, and header attachment; verify AuthContext state transitions.
- What should I check if PDF generation fails?
  - Validate dependencies, fonts, and input data; monitor memory usage during generation.
- How do I handle WhatsApp API limits?
  - Implement rate limiting, retries, and monitor quotas; normalize phone numbers.

[No sources needed since this section provides general guidance]

### Diagnostic Tools and Logging Strategies
- Backend Logging:
  - Enable structured logging for requests, errors, and external API calls.
  - Capture stack traces and correlation IDs for traceability.
- Frontend Logging:
  - Log network requests/responses and state changes in development mode.
  - Use browser developer tools to inspect errors and performance.
- Monitoring:
  - Track error rates, latency percentiles, and resource utilization.
  - Alert on critical thresholds for database connections and external API failures.

[No sources needed since this section provides general guidance]

### Security Best Practices
- Secrets Management:
  - Store secrets securely and rotate regularly.
  - Avoid hardcoding credentials in source code.
- Input Validation:
  - Validate and sanitize all inputs on both frontend and backend.
- Access Control:
  - Enforce role-based permissions consistently across endpoints.
- Transport Security:
  - Use HTTPS everywhere and enforce strong cipher suites.

[No sources needed since this section provides general guidance]

### Maintenance Procedures
- Dependency Updates:
  - Regularly update backend and frontend dependencies; test thoroughly before deployment.
- Database Maintenance:
  - Schedule backups, index optimization, and schema audits.
- Health Checks:
  - Implement endpoint health checks and readiness probes for orchestration platforms.

[No sources needed since this section provides general guidance]