# Deployment Guide

<cite>
**Referenced Files in This Document**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)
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
This deployment guide provides production-ready instructions for deploying the H1MS2 Healthcare Management System, covering both frontend and backend components. It details environment configuration, third-party service setup (WhatsApp API and PDF generation), database initialization, security hardening, monitoring, scaling strategies, containerization, cloud deployment options, maintenance procedures, troubleshooting, and performance optimization.

## Project Structure
The project is organized into two primary layers:
- Backend: Python-based API server with services for PDF generation and WhatsApp messaging, plus database connectivity.
- Frontend: React application served as static assets or via a web server, communicating with the backend API.

```mermaid
graph TB
subgraph "Frontend"
FE_Index["frontend/src/index.js"]
FE_App["frontend/src/App.js"]
FE_Pkg["frontend/package.json"]
FE_HTML["frontend/public/index.html"]
end
subgraph "Backend"
BE_Main["backend/main.py"]
BE_DB["backend/database.py"]
BE_Req["backend/requirements.txt"]
BE_PDF["backend/services/pdf_service.py"]
BE_WA["backend/services/whatsapp_service.py"]
end
FE_Index --> FE_App
FE_App --> FE_Pkg
FE_App --> FE_HTML
FE_App --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_PDF
BE_Main --> BE_WA
```

**Diagram sources**
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/package.json](file://frontend/package.json)
- [frontend/public/index.html](file://frontend/public/index.html)
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)

## Core Components
- Backend API Server: Entry point handling HTTP requests, routing to business logic, integrating with database and external services.
- Database Layer: Manages connection lifecycle, migrations, and query execution.
- PDF Service: Generates PDF documents using an external library or service.
- WhatsApp Service: Integrates with WhatsApp Business API for notifications and messaging.
- Frontend Application: React SPA that consumes backend APIs and renders UI.

Key responsibilities:
- Backend main module orchestrates request processing and service calls.
- Database module abstracts persistence operations.
- Services encapsulate third-party integrations with clear error handling and retries.
- Frontend builds static assets and communicates with backend endpoints.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)

## Architecture Overview
The system follows a typical client-server architecture:
- The React frontend builds static assets and runs in browsers.
- The backend exposes RESTful endpoints consumed by the frontend.
- External services include WhatsApp API and a PDF generation provider/library.
- A relational database stores application data.

```mermaid
graph TB
Client["Browser (React SPA)"] --> API["Backend API Server"]
API --> DB["Database"]
API --> PDF["PDF Generation Service"]
API --> WA["WhatsApp Business API"]
```

**Diagram sources**
- [frontend/src/App.js](file://frontend/src/App.js)
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Backend API Server
- Responsibilities:
  - Initialize application, load configuration, register routes/middleware.
  - Handle authentication, authorization, and input validation.
  - Coordinate calls to database and external services.
- Production considerations:
  - Use a production WSGI/ASGI server (e.g., Gunicorn/Uvicorn) behind a reverse proxy (Nginx).
  - Enable HTTPS termination at the proxy layer.
  - Configure logging, metrics, and health checks.

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant API as "Backend API"
participant DB as "Database"
participant PDF as "PDF Service"
participant WA as "WhatsApp Service"
FE->>API : "HTTP Request"
API->>DB : "Query/Write"
DB-->>API : "Result"
API->>PDF : "Generate PDF"
PDF-->>API : "PDF bytes"
API->>WA : "Send Notification"
WA-->>API : "Status"
API-->>FE : "Response"
```

**Diagram sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Database Layer
- Responsibilities:
  - Manage connection pooling, transactions, and migrations.
  - Provide typed accessors for entities and queries.
- Production considerations:
  - Use managed databases (RDS, Cloud SQL, Azure SQL) with backups and encryption.
  - Enable SSL/TLS for connections.
  - Set up read replicas if needed for scaling reads.

```mermaid
flowchart TD
Start(["App Startup"]) --> InitDB["Initialize Connection Pool"]
InitDB --> Migrate{"Migrations Required?"}
Migrate --> |Yes| RunMig["Run Migrations"]
Migrate --> |No| Ready["Ready"]
RunMig --> Ready
Ready --> HealthCheck["Expose Health Endpoint"]
```

**Diagram sources**
- [backend/database.py](file://backend/database.py)

**Section sources**
- [backend/database.py](file://backend/database.py)

### PDF Generation Service
- Responsibilities:
  - Generate PDFs from templates or HTML content.
  - Handle errors and retries for external providers.
- Production considerations:
  - Cache generated PDFs when appropriate.
  - Use async workers for heavy PDF generation tasks.
  - Monitor provider quotas and rate limits.

```mermaid
flowchart TD
Req["PDF Request"] --> Validate["Validate Input"]
Validate --> Build["Build Template/HTML"]
Build --> Render["Render PDF"]
Render --> Success{"Success?"}
Success --> |Yes| ReturnPDF["Return PDF Bytes"]
Success --> |No| Retry["Retry/Fallback"]
Retry --> ReturnError["Return Error"]
```

**Diagram sources**
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)

### WhatsApp Service
- Responsibilities:
  - Send messages via WhatsApp Business API.
  - Manage tokens, retries, and error codes.
- Production considerations:
  - Securely store credentials and rotate regularly.
  - Implement exponential backoff and circuit breaker patterns.
  - Log message IDs for auditability.

```mermaid
sequenceDiagram
participant API as "Backend API"
participant WA as "WhatsApp Service"
participant WAB as "WhatsApp Business API"
API->>WA : "Send Message"
WA->>WAB : "POST /messages"
WAB-->>WA : "Ack/Error"
WA-->>API : "Status/ID"
```

**Diagram sources**
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Frontend Application
- Responsibilities:
  - Build and serve static assets.
  - Communicate with backend via HTTP clients.
- Production considerations:
  - Build optimized bundles and enable caching headers.
  - Configure CORS and API base URLs via environment variables.
  - Serve through Nginx/Apache or CDN.

```mermaid
flowchart TD
Dev["Source Code"] --> Build["npm build"]
Build --> Assets["Static Assets"]
Assets --> Deploy["Deploy to Web Server/CDN"]
Deploy --> Browser["Browser Loads App"]
Browser --> API["Call Backend API"]
```

**Diagram sources**
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)

**Section sources**
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)

## Dependency Analysis
- Backend dependencies are declared in requirements.txt; install them in a virtual environment or container image.
- Frontend dependencies are declared in package.json; build process uses Node.js toolchain.

```mermaid
graph LR
Pkg["frontend/package.json"] --> FE_Build["Node Build Tools"]
Req["backend/requirements.txt"] --> PyEnv["Python Virtual Env"]
PyEnv --> BE_Server["WSGI/ASGI Server"]
BE_Server --> Ext["External Services"]
```

**Diagram sources**
- [frontend/package.json](file://frontend/package.json)
- [backend/requirements.txt](file://backend/requirements.txt)

**Section sources**
- [frontend/package.json](file://frontend/package.json)
- [backend/requirements.txt](file://backend/requirements.txt)

## Performance Considerations
- Backend:
  - Use connection pooling and tune worker processes/threads.
  - Enable response compression and caching where applicable.
  - Profile hot paths and add indexes to frequently queried tables.
- Frontend:
  - Minimize bundle size, enable code splitting, and leverage CDN caching.
  - Optimize images and use lazy loading.
- Infrastructure:
  - Place a reverse proxy in front of the backend for TLS termination and caching.
  - Scale horizontally with load balancers and stateless app instances.
  - Use managed database features like read replicas and automated backups.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Backend startup failures:
  - Verify environment variables and secrets.
  - Check logs for missing dependencies or misconfigured ports.
- Database connectivity:
  - Ensure network ACLs allow inbound/outbound traffic.
  - Confirm credentials, SSL settings, and firewall rules.
- WhatsApp API errors:
  - Validate token expiration and permissions.
  - Inspect error codes and implement retry/backoff.
- PDF generation timeouts:
  - Increase timeouts and memory limits.
  - Use async workers and queueing for large jobs.
- Frontend build errors:
  - Clear node_modules and reinstall dependencies.
  - Align Node.js version with project requirements.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [backend/services/whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [backend/services/pdf_service.py](file://backend/services/pdf_service.py)
- [frontend/package.json](file://frontend/package.json)

## Conclusion
This guide outlines a robust production deployment strategy for H1MS2, emphasizing secure configuration, reliable integrations, scalable infrastructure, and maintainable operations. Follow the steps to deploy confidently, monitor effectively, and scale as demand grows.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Environment Configuration Requirements
- Backend:
  - Database URL, credentials, and SSL flags.
  - WhatsApp API keys, phone numbers, and webhook secrets.
  - PDF service credentials and template paths.
  - Logging levels, metrics endpoints, and health check paths.
- Frontend:
  - API base URL and feature flags.
  - Build-time environment variables for CDN and analytics.

[No sources needed since this section provides general guidance]

### Third-Party Service Setup
- WhatsApp Business API:
  - Register a business account and obtain API keys.
  - Configure phone number verification and message templates.
  - Set up webhooks for delivery receipts and status updates.
- PDF Generation:
  - Choose a provider or local library (e.g., headless browser or report engine).
  - Prepare templates and configure rendering options.

[No sources needed since this section provides general guidance]

### Database Initialization
- Create schema and seed initial data.
- Apply migrations in CI/CD pipeline before deployment.
- Enable backups and point-in-time recovery.

[No sources needed since this section provides general guidance]

### Security Configurations
- Enforce HTTPS everywhere; disable insecure protocols.
- Rotate secrets regularly and store in a vault.
- Restrict database access via IAM roles and network policies.
- Implement rate limiting and request validation on API endpoints.

[No sources needed since this section provides general guidance]

### Monitoring and Observability
- Expose health and readiness endpoints.
- Collect metrics (CPU, memory, request latency, error rates).
- Centralize logs and set alerts for critical thresholds.

[No sources needed since this section provides general guidance]

### Containerization Options
- Backend:
  - Multi-stage Dockerfile to minimize image size.
  - Use non-root user and read-only filesystem where possible.
- Frontend:
  - Build static assets in a builder stage; serve via lightweight Nginx image.
- Orchestration:
  - Kubernetes manifests for deployments, services, and autoscaling.

[No sources needed since this section provides general guidance]

### Cloud Deployment Strategies
- Platform-as-a-Service:
  - Deploy backend on managed containers or serverless functions.
  - Host frontend on static hosting or CDN-backed storage.
- Infrastructure-as-Code:
  - Define resources (VPC, subnets, databases, load balancers) in IaC.
  - Automate deployments with CI/CD pipelines.

[No sources needed since this section provides general guidance]

### Maintenance Procedures
- Regularly update dependencies and patch vulnerabilities.
- Rotate secrets and certificates.
- Perform periodic disaster recovery drills.
- Review capacity and scale proactively based on metrics.

[No sources needed since this section provides general guidance]