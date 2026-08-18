# Project Overview

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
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
H1MS2 is a multi-role healthcare management platform designed to streamline hospital operations through role-based dashboards, unified patient profiles, and integrated communication services. The system provides a React frontend for interactive user experiences and a Python backend that exposes APIs and services for data management, document generation, and messaging. It aligns with common healthcare workflows such as patient registration, clinical documentation, pharmacy dispensing, billing, and administrative oversight.

Key objectives:
- Provide role-based dashboards tailored to administrators, doctors, pharmacists, receptionists, and accountants.
- Maintain unified patient profiles accessible across roles to ensure consistent care coordination.
- Offer integrated communication via WhatsApp and PDF generation for notifications and reports.
- Implement a service layer architecture on the backend to separate concerns and improve maintainability.

## Project Structure
The project follows a clear separation between frontend and backend:
- Backend (Python): API endpoints, database access, and specialized services for PDF and WhatsApp integrations.
- Frontend (React): Role-aware pages, authentication context, layout components, and API client utilities.

```mermaid
graph TB
subgraph "Frontend"
A["App.js"]
B["index.js"]
C["AuthContext.js"]
D["services/api.js"]
E["pages/* (Dashboards, LoginPage, UnifiedPatientProfile)"]
F["components/layout/* (Header, Sidebar)"]
G["components/WhatsAppDrawer.js"]
end
subgraph "Backend"
H["main.py"]
I["database.py"]
J["services/pdf_service.py"]
K["services/whatsapp_service.py"]
L["test_api.py"]
end
A --> C
A --> D
E --> D
F --> A
G --> D
D --> H
H --> I
H --> J
H --> K
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)

**Section sources**
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)

## Core Components
- Role-based dashboards: Dedicated pages for Admin, Doctor, Pharmacist, Receptionist, and Accountant provide tailored views and actions aligned with each role’s responsibilities.
- Unified patient profiles: A centralized profile page aggregates patient information for cross-role visibility and coordinated care.
- Authentication context: Centralized state for login status and role-based routing decisions.
- Service layer architecture: Backend services encapsulate domain logic (e.g., PDF generation, WhatsApp messaging), while the main API orchestrates requests and delegates to these services.
- Database integration: A dedicated module manages connections and queries used by the API layer.

Practical examples:
- A doctor opens the Doctor Dashboard to view assigned patients and updates clinical notes; the changes are persisted via the backend and reflected in the Unified Patient Profile.
- A pharmacist uses the Pharmacist Dashboard to dispense medications and triggers automated WhatsApp notifications to patients about prescriptions.
- An accountant generates billing reports using the PDF service and shares them securely with stakeholders.

**Section sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Architecture Overview
H1MS2 employs a layered architecture:
- Presentation layer (React): Renders role-specific dashboards and patient profiles, handles user interactions, and communicates with the backend via an API client.
- Application layer (Python API): Exposes endpoints that validate inputs, enforce authorization, and orchestrate business logic.
- Service layer (Python services): Encapsulates specialized functionality like PDF generation and WhatsApp messaging.
- Data layer (Database module): Manages persistence and retrieval of records.

```mermaid
sequenceDiagram
participant User as "User"
participant Frontend as "React App (App.js)"
participant Auth as "AuthContext.js"
participant API as "api.js"
participant Backend as "main.py"
participant DB as "database.py"
participant PDF as "pdf_service.py"
participant WA as "whatsapp_service.py"
User->>Frontend : Login
Frontend->>Auth : Set credentials
Frontend->>API : POST /auth/login
API->>Backend : Forward request
Backend->>DB : Validate user
DB-->>Backend : User record
Backend-->>API : Auth token
API-->>Frontend : Token + role
Frontend->>Frontend : Route to role dashboard
User->>Frontend : Open Unified Patient Profile
Frontend->>API : GET /patients/ : id
API->>Backend : Fetch profile
Backend->>DB : Query patient data
DB-->>Backend : Profile data
Backend-->>API : Profile JSON
API-->>Frontend : Profile UI renders
User->>Frontend : Generate Report
Frontend->>API : POST /reports/pdf
API->>Backend : Generate PDF
Backend->>PDF : Create PDF
PDF-->>Backend : PDF bytes
Backend-->>API : Download link
API-->>Frontend : Link displayed
User->>Frontend : Send WhatsApp Message
Frontend->>API : POST /messages/whatsapp
API->>Backend : Send message
Backend->>WA : Dispatch message
WA-->>Backend : Delivery status
Backend-->>API : Status response
API-->>Frontend : Confirmation shown
```

**Diagram sources**
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Authentication and Role-Based Routing
- The authentication context maintains login state and role information, enabling conditional rendering and protected routes.
- The login page collects credentials and forwards them to the backend API for validation.
- Upon successful authentication, the app routes users to their respective role-based dashboards based on the returned role.

```mermaid
flowchart TD
Start(["Login Page"]) --> Collect["Collect Credentials"]
Collect --> Validate["Call API /auth/login"]
Validate --> Success{"Auth Success?"}
Success --> |Yes| SetRole["Set Role in Context"]
SetRole --> Route["Route to Role Dashboard"]
Success --> |No| Error["Show Error Message"]
Error --> End(["End"])
Route --> End
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

### Role-Based Dashboards
Each dashboard serves a distinct operational scope:
- Admin Dashboard: System configuration, user management, and oversight metrics.
- Doctor Dashboard: Patient lists, clinical notes, and prescription management.
- Pharmacist Dashboard: Inventory checks, dispensing actions, and medication logs.
- Receptionist Dashboard: Appointment scheduling, check-ins, and basic patient info.
- Accountant Dashboard: Billing entries, payment tracking, and report generation.

These dashboards consume shared services and display role-appropriate actions.

**Section sources**
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)

### Unified Patient Profiles
The unified patient profile consolidates demographic, clinical, and administrative data into a single view. It supports:
- Cross-role visibility for coordinated care.
- Updates from multiple roles (doctor notes, pharmacist dispensing, receptionist check-ins).
- Integration points for generating documents or sending messages related to the patient.

```mermaid
classDiagram
class UnifiedPatientProfile {
+string patientId
+string name
+date birthDate
+string contact
+array medicalHistory
+array appointments
+array prescriptions
+updateNotes(data) void
+generateReport() string
+sendMessage(contact, text) void
}
class API {
+getPatient(id) Promise
+updatePatient(id, data) Promise
+generateReport(patientId) Promise
+sendMessage(contact, text) Promise
}
UnifiedPatientProfile --> API : "uses"
```

**Diagram sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

### Integrated Communication Services
- WhatsApp service enables sending appointment reminders, prescription alerts, and follow-up messages directly from the application.
- PDF service generates reports, invoices, and clinical summaries for download or sharing.

```mermaid
sequenceDiagram
participant UI as "UI Component"
participant API as "api.js"
participant Backend as "main.py"
participant WA as "whatsapp_service.py"
participant PDF as "pdf_service.py"
UI->>API : Request send WhatsApp message
API->>Backend : POST /messages/whatsapp
Backend->>WA : Dispatch message
WA-->>Backend : Delivery status
Backend-->>API : Status response
API-->>UI : Confirmation
UI->>API : Request generate PDF
API->>Backend : POST /reports/pdf
Backend->>PDF : Create PDF
PDF-->>Backend : PDF bytes
Backend-->>API : Download URL
API-->>UI : Display download link
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

### Layout and Navigation
- Header and Sidebar components provide consistent navigation and branding across role-based dashboards.
- They integrate with authentication context to reflect logged-in user details and available menu items.

**Section sources**
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

## Dependency Analysis
The frontend depends on React components and the API client to interact with the backend. The backend relies on a database module and specialized services for PDF and WhatsApp functionalities. Tests validate API behavior.

```mermaid
graph LR
Frontend["Frontend (React)"] --> API["api.js"]
API --> Backend["main.py"]
Backend --> DB["database.py"]
Backend --> PDF["pdf_service.py"]
Backend --> WA["whatsapp_service.py"]
Tests["test_api.py"] --> Backend
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [test_api.py](file://backend/test_api.py)

## Performance Considerations
- Minimize unnecessary re-renders in React by leveraging context efficiently and memoizing expensive computations.
- Use pagination and filtering on the backend for large datasets (e.g., patient lists).
- Cache frequently accessed data where appropriate to reduce database load.
- Optimize PDF generation by batching requests and streaming responses when possible.
- Ensure WhatsApp API calls are asynchronous and handle rate limits gracefully.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Authentication failures: Verify credentials and ensure the backend endpoint returns correct tokens and roles. Check network requests in the browser dev tools.
- Missing role-based routes: Confirm that the authentication context sets the role correctly and that routing guards are implemented.
- API errors: Inspect backend logs and test endpoints using the provided test file to isolate issues.
- WhatsApp delivery failures: Validate phone number formats and check service credentials; implement retry logic for transient errors.
- PDF generation problems: Ensure required dependencies are installed and input data is well-formed before generating documents.

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

## Conclusion
H1MS2 delivers a robust, multi-role healthcare management platform that streamlines hospital operations through role-based dashboards, unified patient profiles, and integrated communication services. Its service layer architecture ensures modularity and scalability, while the React frontend offers an intuitive user experience. By aligning with standard healthcare workflows, the system enhances coordination among administrators, clinicians, pharmacists, receptionists, and accountants, ultimately improving care delivery and operational efficiency.

[No sources needed since this section summarizes without analyzing specific files]