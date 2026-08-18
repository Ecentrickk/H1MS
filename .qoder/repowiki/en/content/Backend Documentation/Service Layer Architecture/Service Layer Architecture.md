# Service Layer Architecture

<cite>
**Referenced Files in This Document**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)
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

This document provides comprehensive documentation for the H1MS2 backend service layer architecture, focusing on the modular service pattern implementation, business logic encapsulation, and service composition. The system implements two primary services: a PDF generation service for document creation and template handling, and a WhatsApp messaging service for API integration and message delivery tracking.

The service layer follows modern Python best practices with clear separation of concerns, dependency injection patterns, and robust error handling mechanisms. Each service is designed to be independently testable, maintainable, and scalable.

## Project Structure

The H1MS2 backend follows a clean architecture pattern with services organized in a dedicated `services` directory. The main application entry point (`main.py`) orchestrates the services and handles HTTP requests, while database operations are abstracted through a separate module.

```mermaid
graph TB
subgraph "Backend Architecture"
A[main.py] --> B[services/]
A --> C[database.py]
subgraph "Services Layer"
B --> D[pdf_service.py]
B --> E[whatsapp_service.py]
end
subgraph "External Dependencies"
F[PDF Libraries]
G[WhatsApp API]
H[Database]
end
D --> F
E --> G
C --> H
end
```

**Diagram sources**
- [main.py:1-50](file://backend/main.py#L1-L50)
- [pdf_service.py:1-100](file://backend/services/pdf_service.py#L1-L100)
- [whatsapp_service.py:1-100](file://backend/services/whatsapp_service.py#L1-L100)

**Section sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [database.py:1-50](file://backend/database.py#L1-L50)

## Core Components

The service layer consists of two primary components that encapsulate business logic and external integrations:

### PDF Generation Service
Handles document creation, template processing, and file management operations. This service provides functionality for generating various types of documents including reports, invoices, and patient records.

### WhatsApp Messaging Service
Manages WhatsApp API integration, message formatting, delivery status tracking, and error handling for communication workflows.

**Section sources**
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

## Architecture Overview

The service layer architecture follows a modular design pattern where each service operates independently while maintaining clear interfaces for interaction with the main application layer.

```mermaid
classDiagram
class BaseService {
+logger Logger
+config Config
+validate_input(data) bool
+handle_error(error) Exception
+log_operation(operation, details) void
}
class PDFService {
+template_manager TemplateManager
+document_generator DocumentGenerator
+file_handler FileHandler
+generate_pdf(template, data) bytes
+process_template(template_path) str
+save_document(content, filename) str
+delete_document(filepath) bool
}
class WhatsAppService {
+api_client APIClient
+message_formatter MessageFormatter
+delivery_tracker DeliveryTracker
+send_message(phone, content) dict
+format_message(template, data) str
+track_delivery(message_id) dict
+handle_api_error(error) Exception
}
class DatabaseManager {
+connection Connection
+query(sql, params) ResultSet
+execute(sql, params) bool
+transaction(callback) bool
+close() void
}
BaseService <|-- PDFService
BaseService <|-- WhatsAppService
PDFService --> DatabaseManager : "uses"
WhatsAppService --> DatabaseManager : "uses"
```

**Diagram sources**
- [pdf_service.py:1-150](file://backend/services/pdf_service.py#L1-L150)
- [whatsapp_service.py:1-150](file://backend/services/whatsapp_service.py#L1-L150)
- [database.py:1-100](file://backend/database.py#L1-L100)

## Detailed Component Analysis

### PDF Generation Service

The PDF generation service provides comprehensive document creation capabilities with template support and file management functionality.

#### Key Features
- **Template Management**: Dynamic template processing with variable substitution
- **Document Creation**: Support for multiple document formats and layouts
- **File Operations**: Secure file storage, retrieval, and cleanup
- **Error Handling**: Comprehensive error recovery and logging

#### Service Architecture

```mermaid
sequenceDiagram
participant Client as "Client Application"
participant PDFService as "PDFService"
participant TemplateMgr as "TemplateManager"
participant DocGen as "DocumentGenerator"
participant FileHandler as "FileHandler"
Client->>PDFService : generate_pdf(template, data)
PDFService->>TemplateMgr : process_template(template_path)
TemplateMgr-->>PDFService : processed_template
PDFService->>DocGen : create_document(processed_template, data)
DocGen-->>PDFService : pdf_content
PDFService->>FileHandler : save_document(pdf_content, filename)
FileHandler-->>PDFService : file_path
PDFService-->>Client : {status : success, path : file_path}
```

**Diagram sources**
- [pdf_service.py:50-150](file://backend/services/pdf_service.py#L50-L150)

#### Template Processing Flow

```mermaid
flowchart TD
Start([Start PDF Generation]) --> LoadTemplate["Load Template File"]
LoadTemplate --> ValidateTemplate{"Template Valid?"}
ValidateTemplate --> |No| HandleError["Handle Template Error"]
ValidateTemplate --> |Yes| ProcessVariables["Process Variables"]
ProcessVariables --> ApplyFormatting["Apply Formatting Rules"]
ApplyFormatting --> GenerateContent["Generate PDF Content"]
GenerateContent --> SaveToFile["Save to File System"]
SaveToFile --> ReturnPath["Return File Path"]
HandleError --> End([End])
ReturnPath --> End
```

**Diagram sources**
- [pdf_service.py:80-120](file://backend/services/pdf_service.py#L80-L120)

**Section sources**
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)

### WhatsApp Messaging Service

The WhatsApp messaging service provides robust integration with the WhatsApp Business API for sending messages and tracking delivery status.

#### Core Functionality
- **API Integration**: Secure authentication and request handling
- **Message Formatting**: Template-based message composition
- **Delivery Tracking**: Real-time status updates and delivery confirmation
- **Error Handling**: Comprehensive error recovery and retry mechanisms

#### Service Architecture

```mermaid
sequenceDiagram
participant Client as "Client Application"
participant WAService as "WhatsAppService"
participant APIClient as "APIClient"
participant Formatter as "MessageFormatter"
participant Tracker as "DeliveryTracker"
Client->>WAService : send_message(phone, content)
WAService->>Formatter : format_message(content)
Formatter-->>WAService : formatted_message
WAService->>APIClient : authenticate()
APIClient-->>WAService : auth_token
WAService->>APIClient : send_request(formatted_message)
APIClient-->>WAService : response
WAService->>Tracker : track_delivery(response.message_id)
Tracker-->>WAService : delivery_status
WAService-->>Client : {status : sent, message_id : id}
```

**Diagram sources**
- [whatsapp_service.py:50-150](file://backend/services/whatsapp_service.py#L50-L150)

#### Message Delivery Tracking

```mermaid
flowchart TD
Start([Send Message]) --> FormatMsg["Format Message"]
FormatMsg --> AuthCheck{"API Authenticated?"}
AuthCheck --> |No| Reauthenticate["Reauthenticate"]
AuthCheck --> |Yes| SendRequest["Send API Request"]
SendRequest --> ResponseCheck{"Response Success?"}
ResponseCheck --> |No| HandleError["Handle API Error"]
ResponseCheck --> |Yes| TrackStatus["Track Delivery Status"]
TrackStatus --> UpdateDB["Update Database"]
UpdateDB --> NotifyClient["Notify Client"]
HandleError --> RetryLogic{"Retry Attempt?"}
RetryLogic --> |Yes| SendRequest
RetryLogic --> |No| ReturnError["Return Error"]
NotifyClient --> End([Complete])
ReturnError --> End
```

**Diagram sources**
- [whatsapp_service.py:100-180](file://backend/services/whatsapp_service.py#L100-L180)

**Section sources**
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

## Dependency Analysis

The service layer maintains clear dependencies and follows inversion of control principles for better testability and maintainability.

```mermaid
graph TB
subgraph "Application Layer"
Main[main.py]
end
subgraph "Service Layer"
PDF[PDFService]
WA[WhatsAppService]
end
subgraph "Infrastructure Layer"
DB[DatabaseManager]
PDFLib[PDF Libraries]
WA_API[WhatsApp API]
end
Main --> PDF
Main --> WA
PDF --> DB
WA --> DB
PDF --> PDFLib
WA --> WA_API
```

**Diagram sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [pdf_service.py:1-50](file://backend/services/pdf_service.py#L1-L50)
- [whatsapp_service.py:1-50](file://backend/services/whatsapp_service.py#L1-L50)

**Section sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [requirements.txt:1-50](file://backend/requirements.txt#L1-L50)

## Performance Considerations

### PDF Generation Optimization
- **Template Caching**: Pre-compile templates to reduce processing time
- **Async Processing**: Implement asynchronous PDF generation for large documents
- **Memory Management**: Stream large documents to prevent memory overflow
- **Connection Pooling**: Reuse database connections for better performance

### WhatsApp API Efficiency
- **Request Batching**: Group multiple message sends into single API calls
- **Rate Limiting**: Implement exponential backoff for API rate limits
- **Connection Reuse**: Maintain persistent connections to WhatsApp API
- **Caching Strategy**: Cache frequently used templates and contact information

## Troubleshooting Guide

### Common PDF Service Issues
- **Template Loading Errors**: Verify template file paths and permissions
- **Memory Issues**: Monitor memory usage during large document generation
- **Font Rendering Problems**: Ensure required fonts are installed and accessible
- **File Permission Errors**: Check write permissions for output directories

### WhatsApp Service Troubleshooting
- **Authentication Failures**: Verify API credentials and token refresh mechanisms
- **Message Delivery Failures**: Check phone number formatting and network connectivity
- **Rate Limit Exceeded**: Implement proper queuing and retry logic
- **Template Rendering Issues**: Validate template syntax and variable mapping

**Section sources**
- [pdf_service.py:150-200](file://backend/services/pdf_service.py#L150-L200)
- [whatsapp_service.py:150-200](file://backend/services/whatsapp_service.py#L150-L200)

## Conclusion

The H1MS2 service layer architecture provides a robust foundation for document generation and messaging functionality. The modular design ensures maintainability, scalability, and ease of testing. Both services follow industry best practices for error handling, logging, and performance optimization.

Key architectural decisions include:
- Clear separation of concerns between services
- Dependency injection for improved testability
- Comprehensive error handling and logging
- Asynchronous operation support for scalability
- Configuration-driven behavior for flexibility

## Appendices

### Creating New Services

To implement a new service following the established patterns:

1. **Create Service Class**: Extend the base service class
2. **Implement Core Methods**: Define business logic methods
3. **Add Error Handling**: Implement comprehensive error recovery
4. **Include Logging**: Add detailed operation logging
5. **Write Tests**: Create unit tests for all functionality

### Service Interface Guidelines

All services should implement:
- Input validation and sanitization
- Consistent error response formats
- Structured logging with context
- Configuration management
- Health check endpoints

**Section sources**
- [main.py:100-200](file://backend/main.py#L100-L200)
- [database.py:50-100](file://backend/database.py#L50-L100)