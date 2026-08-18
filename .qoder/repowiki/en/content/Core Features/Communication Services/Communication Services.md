# Communication Services

<cite>
**Referenced Files in This Document**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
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
This document provides comprehensive documentation for the H1MS2 Communication Services with a focus on WhatsApp integration for automated notifications and messaging. It covers the frontend WhatsAppDrawer component interface, message templates, notification triggers, user preferences, backend WhatsApp service implementation, API configuration, message queuing strategies, error handling, setup instructions for WhatsApp Business API, authentication methods, rate limiting considerations, and troubleshooting guidance. It also includes examples of notification workflows and customization options tailored to healthcare scenarios such as appointment reminders, lab results delivery, and pharmacy notifications.

## Project Structure
The project is organized into two primary layers:
- Backend (Python): Implements the WhatsApp service, PDF generation utilities, API endpoints, database interactions, and dependencies.
- Frontend (React): Provides the WhatsAppDrawer UI component, API client services, and application entry points.

```mermaid
graph TB
subgraph "Frontend"
A["App.js"]
B["index.js"]
C["WhatsAppDrawer.js"]
D["api.js"]
end
subgraph "Backend"
E["main.py"]
F["whatsapp_service.py"]
G["pdf_service.py"]
H["database.py"]
I["requirements.txt"]
J["test_api.py"]
end
A --> C
C --> D
D --> E
E --> F
E --> G
E --> H
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)

**Section sources**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

## Core Components
- WhatsAppDrawer (Frontend): A React component that renders a slide-out panel for composing and sending WhatsApp messages, displaying recent activity, and managing user preferences related to WhatsApp notifications.
- WhatsApp Service (Backend): A Python service responsible for formatting messages, integrating with the WhatsApp Business API, handling retries, logging, and returning status updates.
- PDF Service (Backend): Utility for generating documents (e.g., prescriptions, reports) which can be attached or linked in WhatsApp messages.
- API Layer (Backend): HTTP endpoints exposed by the main application to receive requests from the frontend, orchestrate message creation, and delegate to the WhatsApp service.
- Database Integration (Backend): Persists message logs, user preferences, and template configurations.

Key responsibilities:
- Frontend: User interaction, validation, and API calls; local state for draft messages and preference toggles.
- Backend: Message templating, queueing, retry logic, error handling, and external API communication.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The system follows a layered architecture where the frontend communicates with backend APIs to send WhatsApp messages. The backend orchestrates message preparation, optional PDF generation, and delivery via the WhatsApp Business API.

```mermaid
sequenceDiagram
participant UI as "WhatsAppDrawer (Frontend)"
participant API as "API Client (api.js)"
participant Server as "Backend API (main.py)"
participant WA as "WhatsApp Service (whatsapp_service.py)"
participant PDF as "PDF Service (pdf_service.py)"
participant DB as "Database (database.py)"
participant WABA as "WhatsApp Business API"
UI->>API : Compose message + preferences
API->>Server : POST /send-whatsapp
Server->>DB : Validate user preferences
Server->>WA : Format message + attachments
WA->>PDF : Generate PDF if needed
PDF-->>WA : PDF bytes or URL
WA->>WABA : Send message
WABA-->>WA : Delivery status
WA-->>Server : Result + metadata
Server-->>API : Response
API-->>UI : Update UI state
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### WhatsAppDrawer Component Interface
Responsibilities:
- Renders a drawer-like UI for composing WhatsApp messages.
- Displays recent message history and delivery statuses.
- Manages user preferences for WhatsApp notifications (opt-in/opt-out, frequency, media preferences).
- Validates inputs and triggers API calls through the frontend API client.

User Preferences:
- Opt-in/out toggle for receiving WhatsApp notifications.
- Preferred message types (text, media, documents).
- Quiet hours or scheduling preferences.
- Template selection defaults.

Message Templates:
- Predefined templates for common healthcare scenarios (appointment reminders, lab results, prescription alerts).
- Dynamic placeholders for patient name, date/time, doctor name, and report links.

Notification Triggers:
- Manual trigger from the UI.
- Automated triggers from backend events (scheduled jobs, webhook callbacks).

Error Handling:
- Local validation errors surfaced to the user.
- Network errors and server-side failures handled with retry prompts and fallbacks.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

### Backend WhatsApp Service Implementation
Responsibilities:
- Message formatting using templates and dynamic data.
- Integration with WhatsApp Business API for sending text and media messages.
- Retry logic with exponential backoff for transient failures.
- Logging and audit trails for compliance.
- Optional PDF attachment generation via the PDF service.

API Configuration:
- Base URL, versioning, and endpoint paths for WhatsApp Business API.
- Authentication credentials management (tokens, keys).
- Rate limiting parameters and throttling controls.

Message Queuing:
- In-memory or persistent queue for outgoing messages.
- Worker processes or background tasks to handle delivery asynchronously.
- Dead-letter handling for failed messages after max retries.

Error Handling:
- Classification of errors (network, auth, rate limit, invalid recipient).
- Graceful degradation and user feedback.
- Alerting for critical failures.

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

### API Endpoints and Orchestration
Endpoints:
- POST /send-whatsapp: Accepts message payload, validates preferences, and delegates to WhatsApp service.
- GET /templates: Returns available message templates.
- PUT /preferences: Updates user WhatsApp preferences.
- GET /status/{messageId}: Retrieves delivery status and logs.

Orchestration Flow:
- Request validation and authentication.
- Preference checks and template resolution.
- PDF generation when required.
- Queueing and asynchronous delivery.
- Response with status and tracking IDs.

**Section sources**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)

### Frontend API Client
Responsibilities:
- Encapsulates HTTP calls to backend endpoints.
- Handles request/response transformations.
- Manages error states and retries at the client level.
- Provides typed interfaces for message payloads and preferences.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Application Entry Points
- App.js: Configures routing and integrates components including WhatsAppDrawer.
- index.js: Initializes the React application and global providers.

**Section sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

## Dependency Analysis
External Dependencies:
- WhatsApp Business API SDK or HTTP client for messaging.
- PDF generation library for creating attachments.
- Database driver for persistence and preference storage.
- Background task framework for queueing and workers.

Internal Dependencies:
- Frontend depends on api.js for all backend interactions.
- Backend main module depends on whatsapp_service.py and pdf_service.py.
- whatsapp_service.py may depend on database.py for logs and preferences.

```mermaid
graph LR
WA_Drawer["WhatsAppDrawer.js"] --> API_Client["api.js"]
API_Client --> Main_API["main.py"]
Main_API --> WA_Service["whatsapp_service.py"]
Main_API --> PDF_Service["pdf_service.py"]
WA_Service --> DB["database.py"]
WA_Service --> WABA["WhatsApp Business API"]
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

**Section sources**
- [requirements.txt](file://backend/requirements.txt)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Asynchronous Processing: Use background workers to avoid blocking API responses.
- Rate Limiting: Implement token bucket or sliding window algorithms to respect WhatsApp Business API limits.
- Caching: Cache templates and user preferences to reduce database reads.
- Batch Sending: Group non-urgent notifications to minimize API calls.
- Connection Pooling: Reuse HTTP connections for better throughput.
- Compression: Compress large payloads when appropriate.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common Issues:
- Authentication Failures: Verify tokens and permissions; check expiration and scope.
- Rate Limit Errors: Reduce frequency, implement backoff, and monitor quotas.
- Invalid Recipients: Validate phone numbers and opt-in status before sending.
- Media Upload Failures: Ensure file size and format constraints; retry with smaller sizes.
- Delivery Delays: Check network connectivity and queue backlog.

Diagnostic Steps:
- Inspect logs for error codes and stack traces.
- Validate template variables and placeholders.
- Test endpoints with minimal payloads.
- Monitor queue metrics and worker health.

Recovery Actions:
- Retry with exponential backoff for transient errors.
- Move persistent failures to dead-letter queue for manual review.
- Notify administrators via alerting channels.

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)

## Conclusion
The H1MS2 Communication Services provide a robust foundation for WhatsApp-based notifications in healthcare settings. The frontend WhatsAppDrawer offers an intuitive interface for composing and managing messages, while the backend ensures reliable delivery through structured templating, secure authentication, and resilient error handling. Proper configuration, rate limiting, and monitoring are essential to maintain high availability and compliance. Customization options enable tailored workflows for diverse clinical scenarios, improving patient engagement and operational efficiency.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Setup Instructions for WhatsApp Business API
- Create a WhatsApp Business Account and register your business number.
- Obtain API credentials (token, ID) and configure base URLs.
- Set up webhooks for delivery receipts and status updates.
- Configure environment variables securely in the backend.

### Authentication Methods
- Token-based authentication for API access.
- Secure storage of secrets using environment variables or secret managers.
- Scope-limited tokens to restrict capabilities.

### Rate Limiting Considerations
- Respect per-minute and per-day quotas defined by WhatsApp Business API.
- Implement client-side throttling and server-side rate limiting.
- Monitor usage dashboards and adjust thresholds accordingly.

### Notification Workflows Examples
- Appointment Reminders: Triggered 24 hours before scheduled visits; include time, location, and doctor details.
- Lab Results Delivery: Attach PDF reports with secure links; require patient consent.
- Pharmacy Notifications: Inform patients about prescription readiness and pickup instructions.

### Customization Options
- Template Variants: Different tones and languages based on patient profiles.
- Scheduling: Quiet hours and preferred delivery windows.
- Media Preferences: Allow users to choose between text-only or rich media messages.

**Section sources**
- [requirements.txt](file://backend/requirements.txt)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)