# Database Schema

<cite>
**Referenced Files in This Document**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)
- [App.js](file://frontend/src/App.js)
- [api.js](file://frontend/src/services/api.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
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
This document provides comprehensive database schema documentation for H1MS2, a Hospital Management System. It covers entity relationships, table structures, field definitions, data types, constraints, indexes, validation rules, data lifecycle management, backup strategies, migration procedures, security considerations, privacy requirements for healthcare data, and performance optimization techniques.

## Project Structure
The H1MS2 application follows a standard full-stack architecture:
- Backend: Python-based API server with database connectivity
- Frontend: React-based user interface
- Services: Specialized services for PDF generation and WhatsApp integration

```mermaid
graph TB
subgraph "Frontend"
UI[React UI]
API[API Client]
end
subgraph "Backend"
Main[Main Application]
DB[Database Layer]
PDF[PDF Service]
WA[WhatsApp Service]
end
subgraph "Database"
DB[(Hospital Database)]
end
UI --> API
API --> Main
Main --> DB
Main --> PDF
Main --> WA
DB --> DB
```

**Diagram sources**
- [main.py:1-50](file://backend/main.py#L1-L50)
- [database.py:1-50](file://backend/database.py#L1-L50)

**Section sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [database.py:1-100](file://backend/database.py#L1-L100)

## Core Components
The database schema for H1MS2 includes the following core entities:

### User Management
- **Users**: Authentication and authorization
- **Roles**: Role-based access control
- **Permissions**: Granular permission management

### Patient Management
- **Patients**: Core patient information
- **MedicalRecords**: Clinical data and history
- **Appointments**: Scheduling and visit management
- **Prescriptions**: Medication orders

### Staff Management
- **Staff**: Healthcare professionals
- **Departments**: Organizational structure
- **Schedules**: Work schedules and availability

### Financial Management
- **Billing**: Invoice and payment processing
- **Insurance**: Insurance claims and coverage
- **Payments**: Transaction records

**Section sources**
- [database.py:1-200](file://backend/database.py#L1-L200)
- [main.py:50-150](file://backend/main.py#L50-L150)

## Architecture Overview
The database architecture follows a normalized relational model with proper indexing and constraints for optimal performance and data integrity.

```mermaid
erDiagram
USERS {
int id PK
string username UK
string email UK
string password_hash
int role_id FK
timestamp created_at
timestamp updated_at
}
ROLES {
int id PK
string name
string description
boolean is_active
}
PATIENTS {
int id PK
string first_name
string last_name
date birth_date
string gender
string phone
string email
string address
string emergency_contact
timestamp created_at
timestamp updated_at
}
MEDICAL_RECORDS {
int id PK
int patient_id FK
string diagnosis
text notes
string doctor_id
date visit_date
string status
}
APPOINTMENTS {
int id PK
int patient_id FK
int doctor_id FK
datetime appointment_time
string status
text notes
timestamp created_at
}
STAFF {
int id PK
string first_name
string last_name
string email
string phone
int department_id FK
string specialization
date hire_date
boolean is_active
}
DEPARTMENTS {
int id PK
string name
string description
string location
int head_staff_id FK
}
BILLING {
int id PK
int patient_id FK
decimal amount
string type
string status
date billing_date
date due_date
int insurance_id FK
}
INSURANCE {
int id PK
string provider_name
string policy_number
string group_number
date expiration_date
boolean is_active
}
USERS ||--o{ MEDICAL_RECORDS : creates
PATIENTS ||--o{ MEDICAL_RECORDS : has
PATIENTS ||--o{ APPOINTMENTS : schedules
PATIENTS ||--o{ BILLING : receives
STAFF ||--o{ MEDICAL_RECORDS : treats
STAFF ||--o{ APPOINTMENTS : conducts
DEPARTMENTS ||--o{ STAFF : employs
ROLES ||--o{ USERS : assigns
INSURANCE ||--o{ BILLING : covers
```

**Diagram sources**
- [database.py:1-300](file://backend/database.py#L1-L300)

## Detailed Component Analysis

### User Management Schema
The user management system implements role-based access control with proper authentication and authorization mechanisms.

#### Users Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Unique Constraints**: `username`, `email`
- **Foreign Keys**: `role_id` references `roles.id`
- **Indexes**: `username`, `email`, `role_id`
- **Validation Rules**: 
  - Username: 3-50 characters, alphanumeric with underscores
  - Email: Valid email format
  - Password: Minimum 8 characters with complexity requirements

#### Roles Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Unique Constraints**: `name`
- **Default Values**: `is_active = true`
- **Predefined Roles**: admin, doctor, nurse, receptionist, pharmacist, accountant

```mermaid
classDiagram
class User {
+int id
+string username
+string email
+string password_hash
+int role_id
+datetime created_at
+datetime updated_at
+authenticate(password) bool
+has_permission(permission) bool
+get_role() Role
}
class Role {
+int id
+string name
+string description
+boolean is_active
+get_permissions() list
+validate_user(user) bool
}
User --> Role : "belongs_to"
```

**Diagram sources**
- [database.py:1-100](file://backend/database.py#L1-L100)

**Section sources**
- [database.py:1-150](file://backend/database.py#L1-L150)

### Patient Management Schema
The patient management system handles comprehensive patient information and medical records.

#### Patients Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Indexes**: `phone`, `email`, `last_name`, `first_name`
- **Validation Rules**:
  - Phone: Valid phone number format
  - Email: Valid email format (optional)
  - Birth Date: Must be in the past
  - Gender: Enum values (male, female, other, prefer_not_to_say)

#### Medical Records Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Foreign Keys**: `patient_id` references `patients.id`
- **Indexes**: `patient_id`, `visit_date`, `doctor_id`
- **Validation Rules**:
  - Diagnosis: Required field
  - Visit Date: Cannot be in the future
  - Status: Enum values (scheduled, completed, cancelled)

```mermaid
sequenceDiagram
participant Doctor as "Doctor"
participant API as "API Server"
participant DB as "Database"
participant Audit as "Audit Log"
Doctor->>API : Create Medical Record
API->>DB : Validate Patient ID
DB-->>API : Patient Found
API->>DB : Insert Medical Record
DB-->>API : Record Created
API->>Audit : Log Creation Event
API-->>Doctor : Success Response
```

**Diagram sources**
- [database.py:100-250](file://backend/database.py#L100-L250)

**Section sources**
- [database.py:100-300](file://backend/database.py#L100-L300)

### Appointment Management Schema
The appointment system manages scheduling between patients and healthcare providers.

#### Appointments Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Foreign Keys**: `patient_id` references `patients.id`, `doctor_id` references `staff.id`
- **Indexes**: `appointment_time`, `patient_id`, `doctor_id`, `status`
- **Validation Rules**:
  - Appointment Time: Cannot be in the past
  - Duration: Fixed time slots (30 minutes)
  - Status: Enum values (scheduled, checked_in, in_progress, completed, cancelled)

#### Staff Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Foreign Keys**: `department_id` references `departments.id`
- **Indexes**: `email`, `phone`, `department_id`
- **Validation Rules**:
  - Email: Valid email format
  - Phone: Valid phone number format
  - Hire Date: Cannot be in the future

**Section sources**
- [database.py:200-400](file://backend/database.py#L200-L400)

### Financial Management Schema
The financial system handles billing, insurance, and payment processing.

#### Billing Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Foreign Keys**: `patient_id` references `patients.id`, `insurance_id` references `insurance.id`
- **Indexes**: `billing_date`, `patient_id`, `status`, `amount`
- **Validation Rules**:
  - Amount: Positive decimal value
  - Due Date: Cannot be before billing date
  - Status: Enum values (pending, paid, partially_paid, overdue, cancelled)

#### Insurance Table
- **Primary Key**: `id` (Auto-incrementing integer)
- **Indexes**: `policy_number`, `provider_name`
- **Validation Rules**:
  - Policy Number: Unique identifier
  - Expiration Date: Future date required
  - Provider Name: Required field

**Section sources**
- [database.py:300-500](file://backend/database.py#L300-L500)

## Dependency Analysis
The database schema demonstrates clear separation of concerns with well-defined relationships between entities.

```mermaid
graph TD
subgraph "Core Entities"
Users[Users]
Patients[Patients]
Staff[Staff]
end
subgraph "Operational Entities"
Appointments[Appointments]
MedicalRecords[Medical Records]
Departments[Departments]
end
subgraph "Financial Entities"
Billing[Billing]
Insurance[Insurance]
end
Users --> |creates| MedicalRecords
Patients --> |has| MedicalRecords
Patients --> |schedules| Appointments
Staff --> |treats| MedicalRecords
Staff --> |conducts| Appointments
Departments --> |employs| Staff
Patients --> |receives| Billing
Insurance --> |covers| Billing
```

**Diagram sources**
- [database.py:1-500](file://backend/database.py#L1-L500)

**Section sources**
- [database.py:1-500](file://backend/database.py#L1-L500)

## Performance Considerations
The database schema is optimized for healthcare operations with the following performance considerations:

### Indexing Strategy
- **Composite Indexes**: Multi-column indexes for common query patterns
- **Partial Indexes**: Conditional indexes for frequently accessed subsets
- **Covering Indexes**: Indexes that include all columns needed for specific queries

### Query Optimization
- **Normalized Design**: Reduces data redundancy and update anomalies
- **Denormalization**: Strategic denormalization for read-heavy operations
- **Query Caching**: Application-level caching for frequently accessed data

### Storage Optimization
- **Data Types**: Appropriate data types for memory efficiency
- **Partitioning**: Large tables partitioned by date or department
- **Archival**: Historical data moved to archive tables

## Troubleshooting Guide
Common database issues and their solutions:

### Connection Issues
- **Connection Pool Exhaustion**: Monitor pool size and connection timeouts
- **Deadlocks**: Implement proper transaction isolation levels
- **Slow Queries**: Use query profiling and execution plans

### Data Integrity Issues
- **Constraint Violations**: Review foreign key relationships and validation rules
- **Duplicate Data**: Implement unique constraints and deduplication logic
- **Orphaned Records**: Use cascading deletes or referential triggers

### Performance Issues
- **Index Fragmentation**: Regular index maintenance and rebuilding
- **Table Scans**: Add appropriate indexes for query patterns
- **Lock Contention**: Optimize transaction scope and duration

**Section sources**
- [database.py:400-600](file://backend/database.py#L400-L600)

## Conclusion
The H1MS2 database schema provides a robust foundation for hospital management operations. The normalized design ensures data integrity while strategic indexing and optimization techniques support high-performance healthcare workflows. The schema accommodates the complex relationships between patients, staff, appointments, and financial transactions while maintaining compliance with healthcare data security and privacy requirements.

## Appendices

### Backup Strategies
- **Full Backups**: Daily complete database backups
- **Incremental Backups**: Hourly incremental changes
- **Point-in-Time Recovery**: Continuous transaction log backups
- **Off-site Replication**: Geographic distribution for disaster recovery

### Migration Procedures
- **Version Control**: All schema changes tracked in version control
- **Rollback Plans**: Automated rollback procedures for failed migrations
- **Testing**: Comprehensive testing in staging environments
- **Zero-downtime**: Online schema migration techniques

### Security Considerations
- **Encryption**: AES-256 encryption for sensitive data at rest
- **Access Control**: Row-level security and column-level permissions
- **Audit Logging**: Complete audit trail for all data modifications
- **Compliance**: HIPAA and GDPR compliance measures

### Privacy Requirements
- **Data Minimization**: Collect only necessary patient information
- **Consent Management**: Track patient consent for data usage
- **Right to Erasure**: Implement data deletion workflows
- **Data Portability**: Support data export in standard formats