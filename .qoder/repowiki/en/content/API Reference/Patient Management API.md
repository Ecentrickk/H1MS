# Patient Management API

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [API Endpoints Documentation](#api-endpoints-documentation)
7. [Data Models and Schemas](#data-models-and-schemas)
8. [Security Considerations](#security-considerations)
9. [Performance Considerations](#performance-considerations)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction

The Patient Management API is a comprehensive healthcare information system designed to manage patient records, medical history, and cross-departmental data access within a hospital management system (HMS). The system provides RESTful endpoints for CRUD operations on patient data, medical history management, and integration with various hospital departments including pharmacy, accounting, and administrative functions.

The API supports patient registration, profile management, medical record updates, and secure data sharing across different hospital departments while maintaining data integrity and privacy compliance.

## Project Structure

The system follows a modern full-stack architecture with a Python backend using FastAPI/Flask framework and a React frontend:

```mermaid
graph TB
subgraph "Frontend Layer"
UI[React Components]
Services[API Services]
Pages[Patient Profile Pages]
end
subgraph "Backend Layer"
API[API Endpoints]
Services[Business Logic]
DB[(Database)]
end
subgraph "External Services"
PDF[PDF Generation]
WhatsApp[WhatsApp Integration]
end
UI --> Services
Services --> API
API --> Services
Services --> DB
Services --> PDF
Services --> WhatsApp
```

**Diagram sources**
- [main.py:1-50](file://backend/main.py#L1-L50)
- [api.js:1-100](file://frontend/src/services/api.js#L1-L100)

**Section sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [api.js:1-200](file://frontend/src/services/api.js#L1-L200)

## Core Components

### Backend Architecture
The backend implements a modular architecture with clear separation of concerns:

- **API Layer**: HTTP endpoint handlers and request/response processing
- **Service Layer**: Business logic and data manipulation
- **Database Layer**: Data persistence and query operations
- **Integration Layer**: External service integrations (PDF, WhatsApp)

### Frontend Architecture
The React frontend provides a user-friendly interface with:

- **Component-based UI**: Reusable components for consistent user experience
- **State Management**: Context-based state management for application data
- **API Integration**: Service layer for backend communication
- **Routing**: Page-level routing for different hospital departments

**Section sources**
- [main.py:1-150](file://backend/main.py#L1-L150)
- [database.py:1-100](file://backend/database.py#L1-L100)
- [api.js:1-150](file://frontend/src/services/api.js#L1-L150)

## Architecture Overview

The system follows a layered architecture pattern with clear separation between presentation, business logic, and data layers:

```mermaid
sequenceDiagram
participant Client as "Client Application"
participant API as "API Gateway"
participant Service as "Business Logic"
participant DB as "Database"
participant External as "External Services"
Client->>API : HTTP Request
API->>Service : Validate & Process
Service->>DB : Query/Update Data
DB-->>Service : Response Data
Service->>External : Optional Integration
External-->>Service : Integration Result
Service-->>API : Processed Response
API-->>Client : JSON Response
```

**Diagram sources**
- [main.py:50-200](file://backend/main.py#L50-L200)
- [database.py:50-150](file://backend/database.py#L50-L150)

## Detailed Component Analysis

### Patient Management Service
The core patient management functionality handles all CRUD operations for patient records:

```mermaid
classDiagram
class PatientService {
+create_patient(patient_data) Patient
+get_patient(patient_id) Patient
+update_patient(patient_id, update_data) Patient
+delete_patient(patient_id) boolean
+search_patients(search_criteria) Patient[]
+get_medical_history(patient_id) MedicalHistory
+update_medical_history(patient_id, history_data) MedicalHistory
}
class MedicalHistoryService {
+add_medical_record(patient_id, record) MedicalRecord
+get_medical_records(patient_id) MedicalRecord[]
+update_medical_record(record_id, data) MedicalRecord
+delete_medical_record(record_id) boolean
}
class CrossDepartmentAccess {
+authorize_access(user_id, department) boolean
+share_patient_data(patient_id, department) boolean
+audit_access(patient_id, user_id) AuditLog
}
PatientService --> MedicalHistoryService : "uses"
PatientService --> CrossDepartmentAccess : "uses"
```

**Diagram sources**
- [main.py:100-300](file://backend/main.py#L100-L300)
- [database.py:100-250](file://backend/database.py#L100-L250)

### Database Schema Design
The database schema supports comprehensive patient data management:

```mermaid
erDiagram
PATIENT {
uuid id PK
string first_name
string last_name
string email UK
string phone
date birth_date
string gender
string address
timestamp created_at
timestamp updated_at
boolean active
}
MEDICAL_HISTORY {
uuid id PK
uuid patient_id FK
string diagnosis
text description
string treatment_plan
string doctor_notes
timestamp recorded_at
string status
}
MEDICAL_RECORD {
uuid id PK
uuid medical_history_id FK
string record_type
text content
timestamp created_at
string created_by
}
ACCESS_LOG {
uuid id PK
uuid patient_id FK
uuid user_id FK
string department
string action
timestamp accessed_at
}
PATIENT ||--o{ MEDICAL_HISTORY : has
MEDICAL_HISTORY ||--o{ MEDICAL_RECORD : contains
PATIENT ||--o{ ACCESS_LOG : tracked_by
```

**Diagram sources**
- [database.py:150-350](file://backend/database.py#L150-L350)

**Section sources**
- [main.py:100-400](file://backend/main.py#L100-L400)
- [database.py:100-400](file://backend/database.py#L100-L400)

## API Endpoints Documentation

### Patient Registration and Management

#### Create Patient
- **Endpoint**: `POST /api/patients`
- **Description**: Register a new patient in the system
- **Authentication**: Required (Admin/Receptionist role)
- **Request Body**:
```json
{
  "first_name": "string",
  "last_name": "string", 
  "email": "string",
  "phone": "string",
  "birth_date": "YYYY-MM-DD",
  "gender": "male|female|other",
  "address": "string"
}
```
- **Response**: Created patient object with generated ID
- **Status Codes**: 201 (Created), 400 (Validation Error), 409 (Duplicate Email)

#### Get Patient Details
- **Endpoint**: `GET /api/patients/{patient_id}`
- **Description**: Retrieve detailed information about a specific patient
- **Authentication**: Required (Authorized department)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
- **Response**: Complete patient profile with medical history summary
- **Status Codes**: 200 (OK), 404 (Not Found), 403 (Unauthorized)

#### Update Patient Information
- **Endpoint**: `PUT /api/patients/{patient_id}`
- **Description**: Update existing patient information
- **Authentication**: Required (Admin/Receptionist role)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
- **Request Body**: Partial or complete patient data
- **Response**: Updated patient object
- **Status Codes**: 200 (OK), 400 (Validation Error), 404 (Not Found)

#### Delete Patient
- **Endpoint**: `DELETE /api/patients/{patient_id}`
- **Description**: Soft delete a patient record
- **Authentication**: Required (Admin role only)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
- **Response**: Success confirmation
- **Status Codes**: 200 (OK), 404 (Not Found), 403 (Forbidden)

### Medical History Management

#### Add Medical Record
- **Endpoint**: `POST /api/patients/{patient_id}/medical-history`
- **Description**: Add a new medical record to patient's history
- **Authentication**: Required (Doctor role)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
- **Request Body**:
```json
{
  "diagnosis": "string",
  "description": "string",
  "treatment_plan": "string",
  "doctor_notes": "string",
  "status": "active|resolved|chronic"
}
```
- **Response**: Created medical record with timestamp
- **Status Codes**: 201 (Created), 400 (Validation Error), 404 (Patient Not Found)

#### Get Medical History
- **Endpoint**: `GET /api/patients/{patient_id}/medical-history`
- **Description**: Retrieve complete medical history for a patient
- **Authentication**: Required (Authorized department)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
- **Query Parameters**: 
  - `status`: Filter by record status
  - `limit`: Maximum records to return
  - `offset`: Pagination offset
- **Response**: Paginated list of medical records
- **Status Codes**: 200 (OK), 404 (Not Found), 403 (Unauthorized)

#### Update Medical Record
- **Endpoint**: `PUT /api/patients/{patient_id}/medical-history/{record_id}`
- **Description**: Update an existing medical record
- **Authentication**: Required (Doctor role)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
  - `record_id`: UUID of the medical record
- **Request Body**: Partial or complete medical record data
- **Response**: Updated medical record
- **Status Codes**: 200 (OK), 400 (Validation Error), 404 (Not Found)

### Cross-Departmental Data Access

#### Department Authorization
- **Endpoint**: `POST /api/departments/{department_id}/access/{patient_id}`
- **Description**: Grant or revoke department access to patient data
- **Authentication**: Required (Admin role)
- **Path Parameters**: 
  - `department_id`: UUID of the department
  - `patient_id`: UUID of the patient
- **Request Body**:
```json
{
  "access_level": "read|write|admin",
  "expires_at": "YYYY-MM-DDTHH:MM:SSZ"
}
```
- **Response**: Access permission confirmation
- **Status Codes**: 200 (OK), 400 (Validation Error), 404 (Not Found)

#### Audit Trail
- **Endpoint**: `GET /api/patients/{patient_id}/audit-log`
- **Description**: Retrieve audit log for patient data access
- **Authentication**: Required (Admin/Audit role)
- **Path Parameters**: 
  - `patient_id`: UUID of the patient
- **Query Parameters**: 
  - `user_id`: Filter by specific user
  - `department`: Filter by department
  - `start_date`: Start date for filtering
  - `end_date`: End date for filtering
- **Response**: Paginated audit log entries
- **Status Codes**: 200 (OK), 404 (Not Found)

**Section sources**
- [main.py:200-600](file://backend/main.py#L200-L600)
- [api.js:100-300](file://frontend/src/services/api.js#L100-L300)

## Data Models and Schemas

### Patient Model
The patient model represents core patient information with validation rules:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| id | UUID | Auto | Unique | Primary key identifier |
| first_name | String | Yes | Min 2 chars, Max 50 | Patient's first name |
| last_name | String | Yes | Min 2 chars, Max 50 | Patient's last name |
| email | String | Yes | Valid email format, Unique | Contact email |
| phone | String | Yes | Valid phone format | Contact phone number |
| birth_date | Date | Yes | Valid date, Age > 0 | Date of birth |
| gender | Enum | Yes | male/female/other | Gender identity |
| address | String | No | Max 200 chars | Residential address |
| created_at | Timestamp | Auto | Current timestamp | Record creation time |
| updated_at | Timestamp | Auto | Updated timestamp | Last modification time |
| active | Boolean | Default true | true/false | Account status |

### Medical History Model
The medical history model tracks patient medical records:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| id | UUID | Auto | Unique | Primary key identifier |
| patient_id | UUID | Yes | Valid UUID, Exists | Associated patient |
| diagnosis | String | Yes | Min 5 chars, Max 200 | Medical diagnosis |
| description | String | Yes | Min 10 chars, Max 1000 | Detailed description |
| treatment_plan | String | No | Max 500 chars | Treatment plan details |
| doctor_notes | String | No | Max 1000 chars | Doctor's notes |
| recorded_at | Timestamp | Auto | Current timestamp | Record creation time |
| status | Enum | Yes | active/resolved/chronic | Record status |

### Access Control Model
The access control model manages department permissions:

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| id | UUID | Auto | Unique | Permission identifier |
| patient_id | UUID | Yes | Valid UUID, Exists | Protected patient |
| department_id | UUID | Yes | Valid UUID, Exists | Authorized department |
| access_level | Enum | Yes | read/write/admin | Permission level |
| granted_by | UUID | Auto | Valid UUID | Granting user |
| granted_at | Timestamp | Auto | Current timestamp | Permission grant time |
| expires_at | Timestamp | No | Future date | Permission expiry |
| active | Boolean | Default true | true/false | Permission status |

**Section sources**
- [database.py:200-500](file://backend/database.py#L200-L500)

## Security Considerations

### Authentication and Authorization
- **JWT-based Authentication**: Secure token-based authentication system
- **Role-based Access Control (RBAC)**: Granular permissions based on user roles
- **Department Isolation**: Data access restricted by authorized departments
- **Session Management**: Secure session handling with automatic timeout

### Data Protection
- **Input Validation**: Comprehensive input sanitization and validation
- **SQL Injection Prevention**: Parameterized queries and ORM usage
- **XSS Protection**: Content security policies and output encoding
- **CSRF Protection**: Cross-site request forgery prevention measures

### Privacy Compliance
- **HIPAA Compliance**: Healthcare data protection standards
- **Audit Logging**: Complete access trail for regulatory compliance
- **Data Encryption**: Sensitive data encryption at rest and in transit
- **Consent Management**: Patient consent tracking and management

### Security Headers
- **CORS Configuration**: Controlled cross-origin resource sharing
- **Content Security Policy**: Strict content type restrictions
- **Cache Control**: Appropriate caching headers for sensitive data
- **HTTPS Enforcement**: Secure transport layer requirements

**Section sources**
- [main.py:300-500](file://backend/main.py#L300-L500)
- [api.js:200-400](file://frontend/src/services/api.js#L200-L400)

## Performance Considerations

### Database Optimization
- **Indexing Strategy**: Optimized indexes for frequently queried fields
- **Connection Pooling**: Efficient database connection management
- **Query Optimization**: N+1 query prevention and batch operations
- **Caching Layer**: Redis-based caching for frequently accessed data

### API Performance
- **Pagination Support**: Efficient data retrieval with pagination
- **Response Compression**: Gzip compression for large responses
- **Rate Limiting**: API rate limiting to prevent abuse
- **Async Processing**: Background task processing for heavy operations

### Frontend Optimization
- **Lazy Loading**: Component and route lazy loading
- **State Caching**: Local storage caching for static data
- **Image Optimization**: Compressed and optimized media assets
- **Bundle Optimization**: Code splitting and tree shaking

## Troubleshooting Guide

### Common Issues and Solutions

#### Authentication Errors
- **Issue**: 401 Unauthorized errors
- **Causes**: Expired tokens, invalid credentials, missing authorization headers
- **Solution**: Refresh tokens, verify credentials, check authorization headers

#### Database Connection Issues
- **Issue**: Connection timeout or pool exhaustion
- **Causes**: Database overload, connection leaks, network issues
- **Solution**: Monitor connection pool, implement retry logic, check network connectivity

#### Validation Errors
- **Issue**: 400 Bad Request responses
- **Causes**: Invalid input data, missing required fields, format violations
- **Solution**: Validate input data, check field formats, ensure required fields are present

#### Permission Denied Errors
- **Issue**: 403 Forbidden responses
- **Causes**: Insufficient permissions, expired access rights, unauthorized department
- **Solution**: Verify user roles, check department permissions, validate access expiration

### Monitoring and Logging
- **Error Tracking**: Centralized error logging and monitoring
- **Performance Metrics**: API response time and database query metrics
- **Audit Trails**: Complete access logs for security and compliance
- **Health Checks**: System health monitoring and alerting

**Section sources**
- [main.py:500-700](file://backend/main.py#L500-L700)
- [test_api.py:1-200](file://backend/test_api.py#L1-200)

## Conclusion

The Patient Management API provides a comprehensive solution for healthcare data management with robust security, performance optimization, and cross-departmental collaboration capabilities. The system ensures data integrity, privacy compliance, and efficient access control while supporting the complex workflows of modern healthcare environments.

Key strengths include:
- **Comprehensive CRUD Operations**: Full lifecycle management of patient records
- **Advanced Security**: Multi-layered security with role-based access control
- **Scalable Architecture**: Modular design supporting future growth
- **Integration Capabilities**: Seamless integration with external services
- **Compliance Ready**: HIPAA-compliant data handling and audit trails

The API serves as a foundation for building sophisticated healthcare applications while maintaining the highest standards of data security and patient privacy.