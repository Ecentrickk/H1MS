# API Endpoints and Request Handling

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [test_api.py](file://backend/test_api.py)
- [database.py](file://backend/database.py)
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
7. [Authentication and Security](#authentication-and-security)
8. [Request Validation and Error Handling](#request-validation-and-error-handling)
9. [Testing Strategies](#testing-strategies)
10. [Performance Considerations](#performanceconsiderations)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Conclusion](#conclusion)

## Introduction
This document provides comprehensive documentation for the H1MS2 (Healthcare Management System 2) backend application's API endpoints. The system is designed to manage healthcare operations including patient management, appointment scheduling, billing, and communication services through WhatsApp integration.

The backend serves as the core API layer that handles HTTP requests, processes business logic, manages database operations, and integrates with external services like PDF generation and WhatsApp messaging.

## Project Structure
The H1MS2 backend follows a modular architecture pattern:

```mermaid
graph TB
subgraph "Backend Application"
Main[main.py<br/>Main Application]
DB[database.py<br/>Database Layer]
subgraph "Services"
PDF[pdf_service.py<br/>PDF Generation Service]
WA[whatsapp_service.py<br/>WhatsApp Integration]
end
subgraph "Testing"
Test[test_api.py<br/>API Tests]
end
end
subgraph "External Services"
DB[(Database)]
PDFGen[PDF Generator]
WAExt[WhatsApp API]
end
Main --> DB
Main --> PDF
Main --> WA
PDF --> PDFGen
WA --> WAExt
Test --> Main
```

**Diagram sources**
- [main.py:1-50](file://backend/main.py#L1-L50)
- [database.py:1-30](file://backend/database.py#L1-L30)
- [pdf_service.py:1-25](file://backend/services/pdf_service.py#L1-L25)
- [whatsapp_service.py:1-25](file://backend/services/whatsapp_service.py#L1-L25)

**Section sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [database.py:1-50](file://backend/database.py#L1-L50)

## Core Components

### Main Application Controller
The main application file serves as the primary entry point for all API endpoints and request routing. It handles HTTP method dispatching, middleware processing, and response formatting.

### Database Layer
The database module provides abstraction over data persistence operations, including connection management, query execution, and transaction handling.

### Service Layer
Service modules encapsulate specific business functionalities:
- **PDF Service**: Handles document generation and manipulation
- **WhatsApp Service**: Manages communication integrations

**Section sources**
- [main.py:1-150](file://backend/main.py#L1-L150)
- [database.py:1-100](file://backend/database.py#L1-L100)
- [pdf_service.py:1-50](file://backend/services/pdf_service.py#L1-L50)
- [whatsapp_service.py:1-50](file://backend/services/whatsapp_service.py#L1-L50)

## Architecture Overview

```mermaid
sequenceDiagram
participant Client as "Client Application"
participant API as "API Layer"
participant Auth as "Auth Middleware"
participant Service as "Business Logic"
participant DB as "Database"
Client->>API : HTTP Request
API->>Auth : Validate & Authenticate
Auth-->>API : Token Valid/Invalid
API->>Service : Process Request
Service->>DB : Query Data
DB-->>Service : Response Data
Service-->>API : Business Result
API-->>Client : JSON Response
```

**Diagram sources**
- [main.py:50-120](file://backend/main.py#L50-L120)
- [database.py:30-80](file://backend/database.py#L30-L80)

## Detailed Component Analysis

### API Router and Endpoint Handlers
The main application implements a router pattern that maps URL patterns to specific handler functions. Each endpoint includes parameter validation, authentication checks, and response formatting.

### Database Abstraction Layer
The database module provides CRUD operations with proper error handling and connection pooling for optimal performance.

### Service Integration Pattern
Services follow a consistent interface pattern allowing easy testing through mocking and dependency injection.

**Section sources**
- [main.py:100-200](file://backend/main.py#L100-L200)
- [database.py:50-120](file://backend/database.py#L50-L120)

## API Endpoints Documentation

### Authentication Endpoints

#### POST /api/auth/login
**Description**: User authentication and token generation

**Request Schema**:
```json
{
  "username": "string",
  "password": "string"
}
```

**Response Schema**:
```json
{
  "access_token": "string",
  "token_type": "bearer",
  "expires_in": "number",
  "user": {
    "id": "string",
    "username": "string",
    "role": "string"
  }
}
```

**Error Codes**:
- 401: Invalid credentials
- 422: Validation error
- 500: Server error

#### POST /api/auth/register
**Description**: New user registration

**Request Schema**:
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "role": "enum:user|admin|doctor|pharmacist|receptionist|accountant"
}
```

**Response Schema**:
```json
{
  "message": "User registered successfully",
  "user_id": "string"
}
```

**Error Codes**:
- 409: Username or email already exists
- 422: Validation error
- 500: Server error

### Patient Management Endpoints

#### GET /api/patients
**Description**: Retrieve patient list with pagination

**Query Parameters**:
- `page`: integer (default: 1)
- `limit`: integer (default: 20)
- `search`: string (optional search term)
- `sort_by`: string (optional field name)
- `order`: string (asc/desc)

**Response Schema**:
```json
{
  "patients": ["array of patient objects"],
  "total": "number",
  "page": "number",
  "per_page": "number",
  "total_pages": "number"
}
```

#### POST /api/patients
**Description**: Create new patient record

**Request Schema**:
```json
{
  "first_name": "string",
  "last_name": "string",
  "date_of_birth": "date",
  "gender": "enum:male|female|other",
  "phone": "string",
  "email": "string",
  "address": "object",
  "emergency_contact": "object"
}
```

#### GET /api/patients/{patient_id}
**Description**: Get patient details by ID

**Path Parameters**:
- `patient_id`: string (UUID format)

**Response Schema**:
```json
{
  "id": "string",
  "first_name": "string",
  "last_name": "string",
  "date_of_birth": "date",
  "gender": "string",
  "phone": "string",
  "email": "string",
  "address": "object",
  "emergency_contact": "object",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

#### PUT /api/patients/{patient_id}
**Description**: Update patient information

**Request Schema**: Same as POST /api/patients

#### DELETE /api/patients/{patient_id}
**Description**: Delete patient record

**Response Schema**:
```json
{
  "message": "Patient deleted successfully"
}
```

### Appointment Management Endpoints

#### GET /api/appointments
**Description**: Retrieve appointments with filtering

**Query Parameters**:
- `patient_id`: string (optional)
- `doctor_id`: string (optional)
- `date_from`: date (optional)
- `date_to`: date (optional)
- `status`: enum:scheduled|completed|cancelled (optional)

#### POST /api/appointments
**Description**: Schedule new appointment

**Request Schema**:
```json
{
  "patient_id": "string",
  "doctor_id": "string",
  "appointment_date": "datetime",
  "reason": "string",
  "notes": "string"
}
```

#### PUT /api/appointments/{appointment_id}
**Description**: Update appointment status or details

**Request Schema**:
```json
{
  "status": "enum:scheduled|completed|cancelled",
  "notes": "string"
}
```

### Billing and Invoice Endpoints

#### GET /api/invoices
**Description**: Retrieve invoices with filters

**Query Parameters**:
- `patient_id`: string (optional)
- `status`: enum:draft|sent|paid|overdue (optional)
- `date_from`: date (optional)
- `date_to`: date (optional)

#### POST /api/invoices
**Description**: Create new invoice

**Request Schema**:
```json
{
  "patient_id": "string",
  "items": ["array of invoice items"],
  "notes": "string"
}
```

#### GET /api/invoices/{invoice_id}/download
**Description**: Download invoice as PDF

**Response**: PDF file download

### Communication Endpoints

#### POST /api/whatsapp/send
**Description**: Send WhatsApp message

**Request Schema**:
```json
{
  "phone_number": "string",
  "message": "string",
  "template_name": "string (optional)"
}
```

**Response Schema**:
```json
{
  "message_id": "string",
  "status": "sent",
  "timestamp": "datetime"
}
```

#### POST /api/documents/generate-pdf
**Description**: Generate PDF document

**Request Schema**:
```json
{
  "template": "string",
  "data": "object",
  "filename": "string"
}
```

**Response Schema**:
```json
{
  "document_url": "string",
  "file_size": "number",
  "generated_at": "datetime"
}
```

**Section sources**
- [main.py:150-300](file://backend/main.py#L150-L300)
- [test_api.py:1-100](file://backend/test_api.py#L1-L100)

## Authentication and Security

### JWT Token-Based Authentication
The system uses JWT (JSON Web Tokens) for stateless authentication. Tokens include user roles and permissions for authorization.

### Role-Based Access Control (RBAC)
Supported roles:
- **Admin**: Full system access
- **Doctor**: Patient and appointment management
- **Pharmacist**: Prescription and inventory management
- **Receptionist**: Appointment scheduling and patient check-in
- **Accountant**: Billing and financial reporting
- **User**: Basic patient portal access

### Security Headers
All responses include security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Content-Security-Policy: default-src 'self'`

**Section sources**
- [main.py:200-250](file://backend/main.py#L200-L250)
- [database.py:80-120](file://backend/database.py#L80-L120)

## Request Validation and Error Handling

### Input Validation
All endpoints implement strict input validation using schema validation libraries. Common validation rules include:
- Required field checking
- Data type validation
- Format validation (email, phone, dates)
- Range validation for numeric values
- Custom business rule validation

### Error Response Format
Standardized error responses follow this schema:
```json
{
  "error": {
    "code": "string",
    "message": "string",
    "details": "object (optional)",
    "timestamp": "datetime"
  }
}
```

### HTTP Status Codes
- **2xx**: Success responses
- **4xx**: Client errors (validation, authentication, authorization)
- **5xx**: Server errors (database, external service failures)

**Section sources**
- [main.py:250-350](file://backend/main.py#L250-L350)
- [test_api.py:100-200](file://backend/test_api.py#L100-L200)

## Testing Strategies

### Unit Testing Approach
The test_api.py module implements comprehensive unit tests for all API endpoints using pytest framework.

### Mock Implementations
External dependencies are mocked to ensure isolated testing:
- Database connections mocked with in-memory implementations
- External API calls (WhatsApp, PDF generation) mocked with test responses
- Authentication services mocked with test tokens

### Integration Testing
Integration tests verify complete request-response cycles with real database interactions in test environments.

### Test Coverage Requirements
- Minimum 80% code coverage
- All API endpoints must have corresponding tests
- Error scenarios must be tested
- Performance benchmarks included for critical paths

**Section sources**
- [test_api.py:1-300](file://backend/test_api.py#L1-L300)

## Performance Considerations

### Caching Strategy
- Redis caching for frequently accessed data (patient profiles, doctor schedules)
- Response caching for static content
- Database query result caching

### Database Optimization
- Connection pooling for efficient resource usage
- Indexed queries for common search patterns
- Pagination implemented for large datasets

### API Rate Limiting
- Request throttling to prevent abuse
- Different limits per user role
- Sliding window algorithm for rate calculation

### Asynchronous Processing
- Background job processing for long-running tasks
- Message queue for inter-service communication
- Async I/O for external API calls

## Troubleshooting Guide

### Common Issues and Solutions

#### Authentication Failures
- Verify JWT token expiration
- Check user permissions and roles
- Ensure proper header formatting

#### Database Connection Errors
- Verify database credentials
- Check connection pool limits
- Monitor database server health

#### External Service Failures
- Implement retry mechanisms with exponential backoff
- Use circuit breaker pattern for failing services
- Provide fallback responses when possible

### Monitoring and Logging
- Structured logging with correlation IDs
- Performance metrics collection
- Error tracking and alerting

**Section sources**
- [main.py:300-400](file://backend/main.py#L300-L400)
- [database.py:120-180](file://backend/database.py#L120-L180)

## Conclusion
The H1MS2 backend provides a robust, scalable API layer for healthcare management operations. The modular architecture ensures maintainability while comprehensive testing guarantees reliability. The system follows industry best practices for security, performance, and developer experience.

Key strengths include:
- Comprehensive API coverage for healthcare workflows
- Strong security implementation with RBAC
- Extensive testing strategy ensuring code quality
- Scalable architecture supporting growth
- Clear documentation and error handling

Future enhancements should focus on microservices decomposition, advanced caching strategies, and enhanced monitoring capabilities.