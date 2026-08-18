# Core Features

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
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
This document explains the core features of H1MS2 with a focus on:
- Unified Patient Profile system for centralized medical records management
- WhatsApp integration for communication notifications
- PDF generation for automated report creation

It covers feature workflows, user interactions, data models, integration points, configuration options, customization capabilities, troubleshooting guidance, common use cases, and best practices.

## Project Structure
H1MS2 is a full-stack application with a Python backend and a React frontend. The backend exposes APIs and services for PDF generation and WhatsApp messaging, while the frontend provides role-based dashboards and specialized pages such as the Unified Patient Profile and WhatsApp notification drawer.

```mermaid
graph TB
subgraph "Frontend"
FE_App["App.js"]
FE_Index["index.js"]
FE_Patient["UnifiedPatientProfile.js"]
FE_Whatsapp["WhatsAppDrawer.js"]
FE_API["api.js"]
end
subgraph "Backend"
BE_Main["main.py"]
BE_DB["database.py"]
BE_PDF["services/pdf_service.py"]
BE_WA["services/whatsapp_service.py"]
end
FE_App --> FE_Index
FE_Patient --> FE_API
FE_Whatsapp --> FE_API
FE_API --> BE_Main
BE_Main --> BE_DB
BE_Main --> BE_PDF
BE_Main --> BE_WA
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [package.json](file://frontend/package.json)

## Core Components
- Unified Patient Profile: Centralized view and editing of patient demographics, clinical notes, prescriptions, lab results, and visit history.
- WhatsApp Integration: Outbound notifications (appointments, reminders, alerts) via a WhatsApp service; inbound message handling can be extended.
- PDF Generation: Automated creation of reports (visit summaries, prescriptions, lab results) using a dedicated PDF service.

Key responsibilities:
- Frontend orchestrates user interactions and API calls.
- Backend routes requests to services and persists data through the database layer.
- Services encapsulate third-party integrations (WhatsApp) and document generation (PDF).

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Architecture Overview
The system follows a layered architecture:
- Presentation Layer (React): Pages and components render UI and collect user input.
- Service Layer (API client): Encapsulates HTTP calls to backend endpoints.
- Application Layer (FastAPI/Flask-like server): Routes requests, validates inputs, and delegates to domain services.
- Domain Services: PDF generation and WhatsApp messaging.
- Data Access Layer: Database operations for patient records and related entities.

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "UnifiedPatientProfile.js"
participant API as "api.js"
participant BE as "main.py"
participant DB as "database.py"
participant PDF as "pdf_service.py"
participant WA as "whatsapp_service.py"
User->>FE : Open patient profile
FE->>API : GET /patients/{id}
API->>BE : HTTP GET /patients/{id}
BE->>DB : Fetch patient record
DB-->>BE : Patient data
BE-->>API : JSON response
API-->>FE : Render profile
User->>FE : Generate report
FE->>API : POST /reports/pdf
API->>BE : HTTP POST /reports/pdf
BE->>PDF : Build PDF from template/data
PDF-->>BE : PDF bytes
BE-->>API : Download link or bytes
API-->>FE : Trigger download
User->>FE : Send WhatsApp reminder
FE->>API : POST /notifications/whatsapp
API->>BE : HTTP POST /notifications/whatsapp
BE->>WA : Send message
WA-->>BE : Delivery status
BE-->>API : Status
API-->>FE : Show confirmation
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Unified Patient Profile
Purpose:
- Provide a single source of truth for patient information across departments.
- Support viewing, updating, and exporting patient data.

User interactions:
- View consolidated patient details (demographics, visits, labs, prescriptions).
- Edit fields and save changes.
- Generate and download PDF reports.
- Trigger WhatsApp notifications (e.g., appointment reminders).

Data model highlights:
- Patient: identifiers, demographics, contact info.
- Visit: timestamps, reason, provider, notes.
- LabResult: test name, value, reference range, date.
- Prescription: medication, dosage, instructions.

Integration points:
- API client for CRUD operations and report generation.
- PDF service for creating downloadable documents.
- WhatsApp service for sending outbound messages.

Common use cases:
- Clinician updates diagnosis and prescribes medication, then generates a visit summary PDF.
- Receptionist schedules an appointment and sends a WhatsApp reminder.

Best practices:
- Debounce save actions to avoid excessive writes.
- Validate inputs on both frontend and backend.
- Use pagination for large result sets (labs, visits).

Configuration and customization:
- Template selection for PDFs (visit summary, prescription, lab report).
- Message templates for WhatsApp notifications.
- Field visibility per role (doctor, pharmacist, receptionist).

```mermaid
flowchart TD
Start(["Open Patient Profile"]) --> Load["Load Patient Data"]
Load --> Display["Display Profile Tabs"]
Display --> Action{"User Action?"}
Action --> |Edit Fields| Validate["Validate Inputs"]
Validate --> Save["Save Changes"]
Save --> Confirm["Show Success"]
Action --> |Generate Report| SelectTemplate["Select PDF Template"]
SelectTemplate --> RequestPDF["Request PDF Generation"]
RequestPDF --> Download["Download PDF"]
Action --> |Send Reminder| ComposeMsg["Compose WhatsApp Message"]
ComposeMsg --> SendWA["Send via WhatsApp Service"]
SendWA --> Status["Show Delivery Status"]
Confirm --> End(["Done"])
Download --> End
Status --> End
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

### WhatsApp Integration
Purpose:
- Automate outbound notifications to patients and staff via WhatsApp.

Workflow:
- Frontend composes a message or selects a template.
- API call triggers the WhatsApp service.
- Service sends the message and returns delivery status.

Configuration:
- Provider credentials and webhook settings.
- Rate limiting and retry policies.
- Message templates and localization.

Customization:
- Role-based permissions to send messages.
- Dynamic content insertion (patient name, appointment time).
- Attachment support (PDF links).

Error handling:
- Network failures, invalid phone numbers, provider errors.
- Retry with exponential backoff and alerting.

```mermaid
sequenceDiagram
participant FE as "WhatsAppDrawer.js"
participant API as "api.js"
participant BE as "main.py"
participant WA as "whatsapp_service.py"
FE->>API : POST /notifications/whatsapp
API->>BE : HTTP POST /notifications/whatsapp
BE->>WA : send_message(phone, body, attachments?)
WA-->>BE : {status, messageId}
BE-->>API : {success, details}
API-->>FE : Update UI with status
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### PDF Generation
Purpose:
- Create standardized, printable reports from patient data.

Workflow:
- Frontend selects a report type and supplies parameters.
- Backend builds the report using the PDF service.
- Response includes a downloadable file or URL.

Configuration:
- Templates and branding assets.
- Page size, margins, fonts, and language.
- Output format (PDF/A, password protection).

Customization:
- Conditional sections based on data availability.
- Role-specific views (e.g., internal notes hidden for patient copies).
- Watermarks and digital signatures.

Error handling:
- Missing data validation, template rendering errors.
- Fallback to minimal report if partial data exists.

```mermaid
flowchart TD
Start(["Generate Report"]) --> Params["Collect Parameters"]
Params --> Validate["Validate Inputs"]
Validate --> Build["Build Report Data"]
Build --> Render["Render PDF via pdf_service"]
Render --> Output{"Output Type?"}
Output --> |Bytes| ReturnBytes["Return Bytes"]
Output --> |URL| ReturnURL["Return Download URL"]
ReturnBytes --> Done(["Done"])
ReturnURL --> Done
```

**Diagram sources**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
External dependencies are declared in the backend requirements and frontend package files. Key categories include:
- Web framework and routing (backend)
- Database driver and ORM (backend)
- PDF generation library (backend)
- WhatsApp SDK or HTTP client (backend)
- React ecosystem and UI libraries (frontend)

```mermaid
graph LR
FE["Frontend (React)"] --> API["Backend API"]
API --> DB["Database"]
API --> PDF["PDF Service"]
API --> WA["WhatsApp Service"]
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt)
- [package.json](file://frontend/package.json)

**Section sources**
- [requirements.txt](file://backend/requirements.txt)
- [package.json](file://frontend/package.json)

## Performance Considerations
- Caching: Cache frequently accessed patient profiles and static templates.
- Pagination: Implement cursor-based pagination for large lists (labs, visits).
- Async processing: Offload heavy tasks like PDF generation and WhatsApp dispatch to background jobs.
- Connection pooling: Reuse database connections and HTTP clients.
- Compression: Enable gzip/br for API responses and downloads.
- CDN: Serve static assets and generated PDFs via CDN when possible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- WhatsApp delivery failures:
  - Verify phone number formatting and provider credentials.
  - Check rate limits and retry logs.
  - Inspect webhook events for delivery receipts.
- PDF generation errors:
  - Validate required fields and template variables.
  - Ensure font assets and image paths exist.
  - Review memory usage for large reports.
- Database connectivity:
  - Confirm connection strings and network access.
  - Monitor query performance and indexes.
- Frontend API errors:
  - Inspect network tab for status codes and payloads.
  - Handle timeouts and retries gracefully.

Operational tips:
- Centralize logging and correlation IDs across frontend, API, and services.
- Use health check endpoints to monitor service readiness.
- Maintain environment-specific configurations securely.

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2’s core features provide a cohesive platform for managing patient records, communicating via WhatsApp, and generating professional PDF reports. By following the outlined workflows, configurations, and best practices, teams can deliver reliable, scalable, and user-friendly healthcare workflows.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Configuration Options
- WhatsApp:
  - Provider credentials, base URLs, webhook endpoints.
  - Message templates, localization, attachment limits.
  - Retry policy, rate limits, error thresholds.
- PDF:
  - Templates directory, default page settings, fonts.
  - Security options (passwords, watermarks).
  - Output formats and compression levels.
- Database:
  - Connection pool sizes, timeouts, read replicas.
  - Migration strategy and backup schedules.

### Best Practices
- Enforce role-based access control at both frontend and backend.
- Validate and sanitize all inputs; never trust client-side only.
- Version templates and APIs to ensure backward compatibility.
- Monitor key metrics: latency, error rates, delivery success, and memory usage.

### Example Use Cases
- Appointment reminder:
  - Receptionist schedules appointment → System sends WhatsApp reminder → Logs delivery status.
- Discharge summary:
  - Doctor completes visit → Generates PDF discharge summary → Shares with patient via email or download.
- Lab result notification:
  - Lab uploads results → System creates report → Sends WhatsApp alert to patient.

[No sources needed since this section provides general guidance]