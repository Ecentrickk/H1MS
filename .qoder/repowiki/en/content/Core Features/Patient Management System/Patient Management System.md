# Patient Management System

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [test_api.py](file://backend/test_api.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [App.js](file://frontend/src/App.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [Header.js](file://frontend/src/components/layout/Header.js)
- [Sidebar.js](file://frontend/src/components/layout/Sidebar.js)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Database Schema Design](#database-schema-design)
7. [API Endpoints Reference](#api-endpoints-reference)
8. [Security Considerations](#security-considerations)
9. [Integration Points](#integration-points)
10. [Performance Considerations](#performance-considerations)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Conclusion](#conclusion)

## Introduction

The H1MS2 Patient Management System is a comprehensive healthcare management solution designed to centralize patient data management across multiple departments within a medical facility. The system provides a unified patient profile interface that enables seamless access to medical records, appointment scheduling, billing, and pharmaceutical services through role-based access control.

The system follows modern web application architecture with a React frontend and Python backend, implementing RESTful API patterns for cross-platform compatibility and scalability.

## Project Structure

The H1MS2 system is organized into two main components:

### Backend Architecture
- **Python Flask/FastAPI Application**: Core business logic and API endpoints
- **Database Layer**: Structured data persistence with validation
- **Service Layer**: Specialized services for PDF generation and WhatsApp integration
- **Testing Framework**: Comprehensive API testing suite

### Frontend Architecture  
- **React Application**: Modern user interface with component-based architecture
- **State Management**: Context API for authentication and global state
- **Component Library**: Reusable UI components for consistent user experience
- **Multi-Dashboard Interface**: Role-specific dashboards for different user types

```mermaid
graph TB
subgraph "Frontend (React)"
UI[User Interface]
Auth[Authentication Context]
Dashboards[Role-Based Dashboards]
Components[Reusable Components]
end
subgraph "Backend (Python)"
API[REST API Layer]
Services[Business Logic Services]
Database[(Database Layer)]
External[External Services]
end
UI --> API
Auth --> API
Dashboards --> API
Components --> API
API --> Services
Services --> Database
Services --> External
External --> |PDF Generation| PDF[PDF Service]
External --> |Notifications| WhatsApp[WhatsApp Service]
```

**Diagram sources**
- [App.js:1-50](file://frontend/src/App.js#L1-L50)
- [main.py:1-100](file://backend/main.py#L1-L100)

**Section sources**
- [App.js:1-200](file://frontend/src/App.js#L1-L200)
- [main.py:1-150](file://backend/main.py#L1-L150)

## Core Components

### Unified Patient Profile System
The core functionality centers around the Unified Patient Profile component, which serves as the primary interface for accessing comprehensive patient information across all departments.

### Multi-Role Dashboard System
The system implements role-based access control with specialized dashboards for:
- **Doctors**: Medical record access, prescription management, treatment planning
- **Receptionists**: Patient registration, appointment scheduling, basic information updates
- **Administrators**: System configuration, user management, reporting
- **Accountants**: Billing, insurance processing, financial reporting
- **Pharmacists**: Prescription fulfillment, medication inventory, drug interactions

### Authentication and Authorization
The system uses context-based authentication with secure session management and role-based permissions.

**Section sources**
- [UnifiedPatientProfile.js:1-300](file://frontend/src/pages/UnifiedPatientProfile.js#L1-L300)
- [AuthContext.js:1-150](file://frontend/src/context/AuthContext.js#L1-L150)

## Architecture Overview

The H1MS2 system follows a layered architecture pattern with clear separation of concerns:

```mermaid
sequenceDiagram
participant User as Healthcare Worker
participant Frontend as React App
participant API as Backend API
participant DB as Database
participant Services as Business Services
User->>Frontend : Login Request
Frontend->>API : POST /auth/login
API->>DB : Validate Credentials
DB-->>API : User Data
API-->>Frontend : JWT Token + Role
Frontend->>Frontend : Store Session
User->>Frontend : Access Patient Profile
Frontend->>API : GET /patients/{id}
API->>Services : Validate Permissions
Services->>DB : Query Patient Records
DB-->>Services : Patient Data
Services-->>API : Processed Data
API-->>Frontend : Patient Profile
Frontend-->>User : Display Profile
```

**Diagram sources**
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)
- [main.py:1-200](file://backend/main.py#L1-L200)

## Detailed Component Analysis

### Unified Patient Profile Component
The Unified Patient Profile serves as the central hub for patient information management, providing real-time access to medical records, treatment history, and cross-departmental data.

#### Key Features:
- Real-time patient data synchronization
- Cross-departmental record access
- Medical history timeline visualization
- Treatment plan management
- Prescription tracking
- Lab results integration

```mermaid
classDiagram
class UnifiedPatientProfile {
+string patientId
+string patientName
+date dateOfBirth
+string gender
+string contactInfo
+MedicalHistory medicalHistory
+TreatmentPlan treatmentPlan
+Prescriptions prescriptions
+LabResults labResults
+fetchPatientData() Promise
+updateMedicalRecord() Promise
+generateReport() Promise
+exportData() Promise
}
class MedicalHistory {
+Condition[] conditions
+Allergy[] allergies
+Surgery[] surgeries
+FamilyHistory[] familyHistory
+addCondition() void
+updateAllergies() void
+getTimeline() Array
}
class TreatmentPlan {
+string planId
+string diagnosis
+Medication[] medications
+Therapy[] therapies
+date startDate
+date endDate
+status string
+updatePlan() Promise
+addMedication() void
+scheduleFollowUp() void
}
UnifiedPatientProfile --> MedicalHistory : contains
UnifiedPatientProfile --> TreatmentPlan : manages
```

**Diagram sources**
- [UnifiedPatientProfile.js:1-500](file://frontend/src/pages/UnifiedPatientProfile.js#L1-L500)

### Authentication System
The authentication system provides secure access control with role-based permissions and session management.

#### Security Features:
- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing
- Session timeout management
- Audit logging

**Section sources**
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)
- [LoginPage.js:1-150](file://frontend/src/pages/LoginPage.js#L1-L150)

### Dashboard Components
Each dashboard is optimized for specific user roles with tailored interfaces and workflows.

#### Doctor Dashboard Features:
- Patient queue management
- Medical record access
- Prescription writing
- Lab result review
- Appointment scheduling

#### Receptionist Dashboard Features:
- Patient registration
- Appointment booking
- Basic information updates
- Insurance verification
- Queue management

**Section sources**
- [DoctorDashboard.js:1-300](file://frontend/src/pages/DoctorDashboard.js#L1-L300)
- [ReceptionistDashboard.js:1-250](file://frontend/src/pages/ReceptionistDashboard.js#L1-L250)

## Database Schema Design

The database schema is designed to support comprehensive patient management with proper normalization and relationships:

```mermaid
erDiagram
PATIENTS {
uuid id PK
string first_name
string last_name
date date_of_birth
enum gender
string phone_number
string email
string address
string emergency_contact
timestamp created_at
timestamp updated_at
}
MEDICAL_RECORDS {
uuid id PK
uuid patient_id FK
string condition
text description
date diagnosed_date
uuid doctor_id FK
enum status
text notes
timestamp created_at
}
APPOINTMENTS {
uuid id PK
uuid patient_id FK
uuid doctor_id FK
datetime appointment_time
enum type
enum status
text reason
text notes
timestamp scheduled_at
}
PRESCRIPTIONS {
uuid id PK
uuid patient_id FK
uuid doctor_id FK
string medication_name
string dosage
string frequency
int duration_days
date prescribed_date
enum status
text instructions
}
BILLING {
uuid id PK
uuid patient_id FK
uuid appointment_id FK
decimal amount
enum payment_status
string payment_method
date billing_date
timestamp paid_at
}
USERS {
uuid id PK
string username
string email
string password_hash
enum role
boolean is_active
timestamp last_login
}
PATIENTS ||--o{ MEDICAL_RECORDS : has
PATIENTS ||--o{ APPOINTMENTS : schedules
PATIENTS ||--o{ PRESCRIPTIONS : receives
PATIENTS ||--o{ BILLING : generates
USERS ||--o{ APPOINTMENTS : manages
USERS ||--o{ MEDICAL_RECORDS : creates
USERS ||--o{ PRESCRIPTIONS : writes
```

**Diagram sources**
- [database.py:1-300](file://backend/database.py#L1-L300)

### Data Validation Rules

The system implements comprehensive validation rules to ensure data integrity:

#### Patient Registration Validation:
- Required fields: First name, last name, date of birth, gender
- Contact information format validation
- Email format validation
- Phone number format validation
- Age range validation (0-150 years)

#### Medical Record Validation:
- Condition code validation (ICD-10 standards)
- Date consistency checks
- Doctor credential validation
- Status field enumeration validation

#### Appointment Scheduling Validation:
- Time slot availability checking
- Doctor schedule conflict prevention
- Patient eligibility validation
- Insurance coverage verification

**Section sources**
- [database.py:1-400](file://backend/database.py#L1-L400)

## API Endpoints Reference

### Authentication Endpoints
- `POST /api/auth/login` - User authentication
- `POST /api/auth/logout` - Session termination
- `GET /api/auth/verify` - Token validation
- `PUT /api/auth/password/change` - Password update

### Patient Management Endpoints
- `GET /api/patients` - List all patients (with pagination)
- `GET /api/patients/{id}` - Get patient details
- `POST /api/patients` - Register new patient
- `PUT /api/patients/{id}` - Update patient information
- `DELETE /api/patients/{id}` - Archive patient record
- `GET /api/patients/{id}/medical-records` - Get medical history
- `POST /api/patients/{id}/medical-records` - Add medical record

### Appointment Management Endpoints
- `GET /api/appointments` - List appointments
- `POST /api/appointments` - Schedule appointment
- `PUT /api/appointments/{id}` - Update appointment
- `DELETE /api/appointments/{id}` - Cancel appointment
- `GET /api/doctors/schedule` - Get doctor availability

### Billing and Financial Endpoints
- `GET /api/billing/{patient-id}` - Get billing history
- `POST /api/billing` - Create billing record
- `PUT /api/billing/{id}/payment` - Process payment
- `GET /api/reports/financial` - Generate financial reports

### Integration Endpoints
- `POST /api/integration/pdf/generate` - Generate PDF documents
- `POST /api/integration/whatsapp/send` - Send WhatsApp notifications
- `GET /api/integration/status` - Check service status

**Section sources**
- [test_api.py:1-200](file://backend/test_api.py#L1-L200)
- [api.js:1-300](file://frontend/src/services/api.js#L1-L300)

## Security Considerations

### Data Protection Measures
The system implements multiple layers of security to protect sensitive medical information:

#### Authentication and Authorization:
- JWT-based token authentication with expiration
- Role-based access control (RBAC)
- Session timeout management
- Multi-factor authentication support

#### Data Encryption:
- AES-256 encryption for sensitive data at rest
- TLS 1.3 for data in transit
- Field-level encryption for PHI (Protected Health Information)
- Secure key management with rotation policies

#### Compliance and Auditing:
- HIPAA compliance measures
- Comprehensive audit logging
- Data retention policies
- Privacy controls and consent management

#### Input Validation and Sanitization:
- Server-side input validation
- SQL injection prevention
- XSS protection
- CSRF tokens

**Section sources**
- [AuthContext.js:1-200](file://frontend/src/context/AuthContext.js#L1-L200)
- [main.py:1-200](file://backend/main.py#L1-L200)

## Integration Points

### External Service Integrations

#### PDF Generation Service
The system integrates with PDF generation services for creating medical reports, prescriptions, and billing documents.

```mermaid
sequenceDiagram
participant UI as User Interface
participant API as Backend API
participant PDF as PDF Service
participant Storage as File Storage
UI->>API : Request PDF Generation
API->>PDF : Generate Document
PDF->>Storage : Save Generated PDF
Storage-->>PDF : File Path
PDF-->>API : PDF URL
API-->>UI : Download Link
```

**Diagram sources**
- [pdf_service.py:1-150](file://backend/services/pdf_service.py#L1-L150)

#### WhatsApp Notification Service
The system provides WhatsApp integration for appointment reminders, test results, and important notifications.

#### Third-party API Integrations:
- Insurance verification APIs
- Laboratory result integration
- Pharmacy system connectivity
- Electronic Health Record (EHR) interoperability

**Section sources**
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-150](file://backend/services/whatsapp_service.py#L1-L150)

## Performance Considerations

### Database Optimization
- Indexed queries for frequently accessed patient data
- Connection pooling for database efficiency
- Caching strategies for static data
- Read replicas for high-traffic operations

### API Performance
- Response caching with Redis
- Pagination for large datasets
- Asynchronous processing for heavy operations
- Rate limiting and throttling

### Frontend Optimization
- Lazy loading of components
- Image optimization and caching
- Bundle splitting and code splitting
- Client-side caching strategies

### Scalability Considerations
- Horizontal scaling support
- Microservices architecture readiness
- Load balancing implementation
- Container orchestration support

## Troubleshooting Guide

### Common Issues and Solutions

#### Authentication Problems:
- **Issue**: Users unable to login
- **Solution**: Verify JWT token validity, check user credentials, verify database connectivity

#### Patient Data Access Issues:
- **Issue**: Permission denied errors
- **Solution**: Check user roles, verify authorization policies, review access control lists

#### Performance Issues:
- **Issue**: Slow page loads or API responses
- **Solution**: Monitor database query performance, check cache hit rates, analyze network latency

#### Integration Failures:
- **Issue**: PDF generation or WhatsApp notifications failing
- **Solution**: Verify external service connectivity, check API credentials, monitor service health

### Monitoring and Logging
- Centralized logging with structured log formats
- Performance metrics collection
- Error tracking and alerting
- Audit trail maintenance

**Section sources**
- [test_api.py:1-300](file://backend/test_api.py#L1-L300)

## Conclusion

The H1MS2 Patient Management System provides a comprehensive, secure, and scalable solution for managing patient data across multiple healthcare departments. The unified patient profile approach ensures that healthcare providers have immediate access to complete patient information, improving care coordination and reducing medical errors.

Key strengths of the system include:
- **Centralized Data Management**: Single source of truth for patient information
- **Role-Based Access Control**: Secure multi-user environment with appropriate permissions
- **Comprehensive Integration**: Seamless connectivity with external healthcare systems
- **Scalable Architecture**: Designed for growth and future expansion
- **Security-First Approach**: Robust protection of sensitive medical information

The system's modular design allows for easy customization and extension, making it suitable for various healthcare settings from small clinics to large hospital networks. With its focus on usability, security, and performance, H1MS2 represents a modern approach to healthcare data management that prioritizes both patient care and operational efficiency.