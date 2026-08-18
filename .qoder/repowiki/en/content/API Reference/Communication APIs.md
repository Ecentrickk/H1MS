# Communication APIs

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)
- [test_api.py](file://backend/test_api.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [API Endpoints Documentation](#api-endpoints-documentation)
7. [Message Templates](#message-templates)
8. [Error Handling](#error-handling)
9. [Performance Considerations](#performance-considerations)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction

This document provides comprehensive API documentation for the communication services implemented in the H1MS2 project, focusing on WhatsApp integration capabilities. The system provides a robust messaging platform that enables healthcare professionals to communicate with patients through WhatsApp messages, including appointment reminders, test results, notifications, and general health updates.

The communication system is built with a modern architecture featuring:
- RESTful API endpoints for message management
- WhatsApp Business API integration
- Message queue management for reliable delivery
- Template-based messaging system
- Real-time notification handling
- Delivery status tracking and confirmation

## Project Structure

The communication system follows a modular architecture with clear separation of concerns:

```mermaid
graph TB
subgraph "Frontend"
UI[User Interface]
WA_Drawer[WhatsApp Drawer Component]
API_Service[API Service Layer]
end
subgraph "Backend"
Main_App[Main Application]
WA_Service[WhatsApp Service]
Database[Database Layer]
PDF_Service[PDF Service]
end
subgraph "External Services"
WhatsApp_API[WhatsApp Business API]
SMS_Gateway[SMS Gateway]
Email_Service[Email Service]
end
UI --> API_Service
WA_Drawer --> API_Service
API_Service --> Main_App
Main_App --> WA_Service
Main_App --> Database
WA_Service --> WhatsApp_API
WA_Service --> PDF_Service
PDF_Service --> Database
```

**Diagram sources**
- [main.py:1-50](file://backend/main.py#L1-L50)
- [whatsapp_service.py:1-100](file://backend/services/whatsapp_service.py#L1-L100)
- [api.js:1-100](file://frontend/src/services/api.js#L1-L100)

**Section sources**
- [main.py:1-100](file://backend/main.py#L1-L100)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)
- [api.js:1-150](file://frontend/src/services/api.js#L1-L150)

## Core Components

### WhatsApp Service Component

The WhatsApp service is the core component responsible for managing all WhatsApp-related operations including message sending, template management, and delivery status tracking.

#### Key Features:
- **Message Queue Management**: Handles asynchronous message processing
- **Template Engine**: Manages reusable message templates
- **Delivery Tracking**: Monitors message delivery status
- **Error Recovery**: Implements retry mechanisms for failed messages
- **Rate Limiting**: Prevents API quota exhaustion

#### Data Structures:

```mermaid
classDiagram
class WhatsAppMessage {
+string id
+string recipient_phone
+string message_content
+string template_name
+string status
+datetime created_at
+datetime sent_at
+datetime delivered_at
+string error_message
+send() bool
+get_status() string
+retry_send() bool
}
class MessageTemplate {
+string name
+string content
+map~string,string~ variables
+validate() bool
+render(data) string
}
class DeliveryStatus {
+string message_id
+string status
+datetime timestamp
+string error_code
+update_status(new_status) void
}
WhatsAppMessage --> MessageTemplate : "uses"
WhatsAppMessage --> DeliveryStatus : "tracks"
```

**Diagram sources**
- [whatsapp_service.py:50-150](file://backend/services/whatsapp_service.py#L50-L150)

**Section sources**
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

### Database Integration

The database layer manages message persistence, user preferences, and system configuration for the communication system.

#### Key Tables:
- **messages**: Stores all outgoing and incoming messages
- **message_templates**: Contains predefined message templates
- **delivery_logs**: Tracks message delivery status and errors
- **user_preferences**: Manages communication preferences per user

**Section sources**
- [database.py:1-100](file://backend/database.py#L1-L100)

## Architecture Overview

The communication system follows a microservices-inspired architecture with clear separation between frontend, backend, and external integrations:

```mermaid
sequenceDiagram
participant User as "Healthcare User"
participant Frontend as "React Frontend"
participant Backend as "FastAPI Backend"
participant WA_Service as "WhatsApp Service"
participant DB as "Database"
participant WA_API as "WhatsApp Business API"
User->>Frontend : Send Message Request
Frontend->>Backend : POST /api/messages/send
Backend->>DB : Validate User & Permissions
Backend->>WA_Service : Process Message
WA_Service->>DB : Save Message Record
WA_Service->>WA_API : Send via WhatsApp API
WA_API-->>WA_Service : Delivery Confirmation
WA_Service->>DB : Update Status
WA_Service-->>Backend : Success Response
Backend-->>Frontend : Message Sent Confirmation
Frontend-->>User : Display Success
```

**Diagram sources**
- [main.py:100-200](file://backend/main.py#L100-L200)
- [whatsapp_service.py:100-200](file://backend/services/whatsapp_service.py#L100-L200)

## Detailed Component Analysis

### Message Sending Workflow

The message sending process involves multiple steps to ensure reliability and proper tracking:

```mermaid
flowchart TD
Start([Message Request Received]) --> Validate["Validate Input & Permissions"]
Validate --> Valid{"Valid Request?"}
Valid --> |No| ReturnError["Return Validation Error"]
Valid --> |Yes| CheckTemplate["Check Message Template"]
CheckTemplate --> TemplateFound{"Template Found?"}
TemplateFound --> |No| CreateCustom["Create Custom Message"]
TemplateFound --> |Yes| RenderTemplate["Render Template Variables"]
RenderTemplate --> QueueMessage["Queue Message for Processing"]
CreateCustom --> QueueMessage
QueueMessage --> ProcessQueue["Process Message Queue"]
ProcessQueue --> SendViaAPI["Send via WhatsApp API"]
SendViaAPI --> APISuccess{"API Call Success?"}
APISuccess --> |No| HandleError["Handle API Error"]
APISuccess --> |Yes| TrackDelivery["Track Delivery Status"]
TrackDelivery --> UpdateDB["Update Database Records"]
UpdateDB --> ReturnSuccess["Return Success Response"]
HandleError --> RetryLogic["Apply Retry Logic"]
RetryLogic --> MaxRetries{"Max Retries Reached?"}
MaxRetries --> |No| Requeue["Requeue Message"]
MaxRetries --> |Yes| LogFailure["Log Failure & Notify Admin"]
Requeue --> ProcessQueue
LogFailure --> ReturnError
ReturnSuccess --> End([Complete])
ReturnError --> End
```

**Diagram sources**
- [whatsapp_service.py:150-300](file://backend/services/whatsapp_service.py#L150-L300)

**Section sources**
- [whatsapp_service.py:100-300](file://backend/services/whatsapp_service.py#L100-L300)

### Notification System

The notification system handles various types of communications beyond WhatsApp messages:

#### Notification Types:
- **Appointment Reminders**: Automated reminders for upcoming appointments
- **Test Results**: Secure delivery of medical test results
- **Prescription Alerts**: Notifications about prescription availability
- **System Alerts**: Critical system notifications for administrators
- **Patient Updates**: General patient information updates

#### Notification Channels:
- WhatsApp Messages (Primary)
- SMS (Fallback)
- Email (Backup)
- In-app Notifications (Real-time)

**Section sources**
- [whatsapp_service.py:200-400](file://backend/services/whatsapp_service.py#L200-L400)

## API Endpoints Documentation

### Message Management Endpoints

#### Send WhatsApp Message
**Endpoint**: `POST /api/messages/send`

**Description**: Sends a WhatsApp message to a specified recipient.

**Request Schema**:
```json
{
  "recipient_phone": "+1234567890",
  "message_type": "text|template|media",
  "content": {
    "text": "Message content",
    "template_name": "appointment_reminder",
    "variables": {
      "patient_name": "John Doe",
      "appointment_date": "2024-01-15",
      "doctor_name": "Dr. Smith"
    },
    "media_url": "https://example.com/document.pdf"
  },
  "priority": "normal|high|urgent",
  "schedule_time": "2024-01-15T10:00:00Z"
}
```

**Response Schema**:
```json
{
  "success": true,
  "message_id": "msg_123456789",
  "status": "queued",
  "estimated_delivery": "2024-01-15T10:00:30Z",
  "tracking_url": "/api/messages/msg_123456789/status"
}
```

**Error Responses**:
- `400 Bad Request`: Invalid phone number format or missing required fields
- `401 Unauthorized`: Invalid authentication token
- `403 Forbidden`: Insufficient permissions
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server-side processing error

**Section sources**
- [main.py:50-150](file://backend/main.py#L50-L150)

#### Get Message Status
**Endpoint**: `GET /api/messages/{message_id}/status`

**Description**: Retrieves the current status and delivery details of a specific message.

**Path Parameters**:
- `message_id`: Unique identifier of the message

**Response Schema**:
```json
{
  "message_id": "msg_123456789",
  "status": "delivered|read|failed|pending",
  "sent_at": "2024-01-15T10:00:00Z",
  "delivered_at": "2024-01-15T10:00:15Z",
  "read_at": "2024-01-15T10:05:00Z",
  "error_details": null,
  "delivery_attempts": 1,
  "last_error": null
}
```

**Section sources**
- [main.py:150-250](file://backend/main.py#L150-L250)

#### Batch Message Operations
**Endpoint**: `POST /api/messages/batch`

**Description**: Sends multiple messages in a single request for improved performance.

**Request Schema**:
```json
{
  "messages": [
    {
      "recipient_phone": "+1234567890",
      "message_type": "template",
      "template_name": "appointment_reminder",
      "variables": {"patient_name": "John Doe"}
    },
    {
      "recipient_phone": "+0987654321", 
      "message_type": "text",
      "content": {"text": "Hello, this is a test message"}
    }
  ],
  "priority": "normal",
  "batch_id": "batch_123456"
}
```

**Response Schema**:
```json
{
  "success": true,
  "batch_id": "batch_123456",
  "total_messages": 2,
  "processed": 2,
  "failed": 0,
  "message_ids": ["msg_123456789", "msg_987654321"],
  "processing_status": "completed"
}
```

**Section sources**
- [main.py:250-350](file://backend/main.py#L250-L350)

### Template Management Endpoints

#### Create Message Template
**Endpoint**: `POST /api/templates`

**Description**: Creates a new reusable message template with variable placeholders.

**Request Schema**:
```json
{
  "name": "appointment_reminder",
  "content": "Dear {{patient_name}}, your appointment with {{doctor_name}} is scheduled for {{appointment_date}} at {{appointment_time}}. Please arrive 15 minutes early.",
  "variables": ["patient_name", "doctor_name", "appointment_date", "appointment_time"],
  "category": "appointments",
  "is_active": true,
  "language": "en"
}
```

**Response Schema**:
```json
{
  "success": true,
  "template_id": "tmpl_123456",
  "name": "appointment_reminder",
  "created_at": "2024-01-15T10:00:00Z",
  "validation_status": "valid"
}
```

**Section sources**
- [main.py:350-450](file://backend/main.py#L350-L450)

#### List Available Templates
**Endpoint**: `GET /api/templates`

**Description**: Retrieves all available message templates with filtering options.

**Query Parameters**:
- `category`: Filter by template category (appointments, prescriptions, test_results)
- `language`: Filter by template language (en, es, fr)
- `is_active`: Filter active/inactive templates

**Response Schema**:
```json
{
  "success": true,
  "templates": [
    {
      "id": "tmpl_123456",
      "name": "appointment_reminder",
      "category": "appointments",
      "language": "en",
      "is_active": true,
      "variable_count": 4,
      "usage_count": 150
    }
  ],
  "total_count": 1,
  "page": 1,
  "per_page": 50
}
```

**Section sources**
- [main.py:450-550](file://backend/main.py#L450-L550)

### Delivery Status Webhook
**Endpoint**: `POST /api/webhooks/delivery-status`

**Description**: Receives delivery status updates from WhatsApp Business API.

**Webhook Payload**:
```json
{
  "event": "delivery_status",
  "message_id": "msg_123456789",
  "phone_number": "+1234567890",
  "status": "delivered|read|failed",
  "timestamp": "2024-01-15T10:00:15Z",
  "error_code": null,
  "error_message": null
}
```

**Response Schema**:
```json
{
  "success": true,
  "processed": true,
  "updated_message_id": "msg_123456789"
}
```

**Section sources**
- [main.py:550-650](file://backend/main.py#L550-L650)

## Message Templates

### Predefined Template Categories

#### Appointment Templates
- **appointment_reminder**: Standard appointment reminder with date/time details
- **appointment_confirmation**: Confirmation after successful appointment booking
- **appointment_cancellation**: Cancellation notification with rescheduling options
- **appointment_reschedule**: Rescheduling confirmation with new time details

#### Prescription Templates
- **prescription_ready**: Notification when prescription is ready for pickup
- **prescription_refill_reminder**: Reminder for prescription refills
- **medication_instructions**: Detailed medication instructions

#### Test Result Templates
- **test_results_available**: Notification that test results are available
- **test_results_summary**: Summary of test results with interpretation
- **abnormal_result_alert**: Alert for abnormal test results requiring attention

#### General Health Templates
- **health_tip**: Daily health tips and wellness advice
- **vaccination_reminder**: Vaccination schedule reminders
- **follow_up_appointment**: Follow-up appointment scheduling

### Template Variable System

Templates support dynamic content through variable substitution:

| Variable | Description | Example |
|----------|-------------|---------|
| `{{patient_name}}` | Patient's full name | John Doe |
| `{{doctor_name}}` | Healthcare provider name | Dr. Smith |
| `{{appointment_date}}` | Appointment date | 2024-01-15 |
| `{{appointment_time}}` | Appointment time | 10:00 AM |
| `{{facility_name}}` | Healthcare facility name | City Hospital |
| `{{contact_phone}}` | Contact phone number | +1234567890 |
| `{{result_value}}` | Test result value | 120/80 mmHg |
| `{{next_action}}` | Recommended next action | Schedule follow-up |

**Section sources**
- [whatsapp_service.py:300-500](file://backend/services/whatsapp_service.py#L300-L500)

## Error Handling

### Error Response Format

All API endpoints return consistent error responses:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid phone number format",
    "details": {
      "field": "recipient_phone",
      "value": "1234567890",
      "expected_format": "+1234567890"
    },
    "timestamp": "2024-01-15T10:00:00Z",
    "request_id": "req_123456789"
  }
}
```

### Common Error Codes

| Error Code | HTTP Status | Description | Resolution |
|------------|-------------|-------------|------------|
| `VALIDATION_ERROR` | 400 | Invalid input data | Check request schema and field formats |
| `AUTHENTICATION_ERROR` | 401 | Invalid or expired token | Refresh authentication token |
| `PERMISSION_DENIED` | 403 | Insufficient permissions | Verify user role and access rights |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests | Implement exponential backoff |
| `MESSAGE_DELIVERY_FAILED` | 500 | WhatsApp API error | Check recipient number and retry |
| `TEMPLATE_NOT_FOUND` | 404 | Template does not exist | Verify template ID and activation status |
| `PHONE_NUMBER_INVALID` | 400 | Invalid phone number format | Use E.164 format (+country code) |
| `QUOTA_EXCEEDED` | 429 | WhatsApp API quota limit | Wait for quota reset or upgrade plan |

### Retry Mechanism

The system implements automatic retry logic for transient failures:

```mermaid
flowchart TD
Start([API Call Failed]) --> CheckError{"Error Type?"}
CheckError --> |Transient| RetryCount["Retry Count < 3?"]
CheckError --> |Permanent| LogError["Log Permanent Error"]
RetryCount --> |Yes| Backoff["Exponential Backoff"]
RetryCount --> |No| Fail["Mark as Failed"]
Backoff --> RetryCall["Retry API Call"]
RetryCall --> Success{"Success?"}
Success --> |Yes| Complete["Complete Successfully"]
Success --> |No| RetryCount
LogError --> NotifyAdmin["Notify Administrator"]
Fail --> NotifyAdmin
NotifyAdmin --> End([End])
Complete --> End
```

**Diagram sources**
- [whatsapp_service.py:400-600](file://backend/services/whatsapp_service.py#L400-L600)

**Section sources**
- [main.py:650-750](file://backend/main.py#L650-L750)
- [whatsapp_service.py:400-600](file://backend/services/whatsapp_service.py#L400-L600)

## Performance Considerations

### Message Queue Optimization

The system uses efficient queue management to handle high-volume messaging:

- **Priority Queues**: Urgent messages processed before normal priority
- **Batch Processing**: Multiple messages processed in batches for efficiency
- **Connection Pooling**: Reused WhatsApp API connections reduce overhead
- **Caching**: Frequently used templates cached in memory
- **Asynchronous Processing**: Non-blocking message sending operations

### Rate Limiting Strategy

- **Per-User Limits**: Prevent individual users from overwhelming the system
- **Global Limits**: Protect overall system stability
- **Adaptive Throttling**: Dynamic rate adjustment based on system load
- **Quota Monitoring**: Real-time monitoring of WhatsApp API quotas

### Database Optimization

- **Indexing**: Optimized indexes for frequently queried fields
- **Connection Pooling**: Efficient database connection management
- **Read Replicas**: Separate read replicas for query-heavy operations
- **Archival Strategy**: Old message logs archived to cold storage

**Section sources**
- [whatsapp_service.py:500-700](file://backend/services/whatsapp_service.py#L500-L700)
- [database.py:100-200](file://backend/database.py#L100-L200)

## Troubleshooting Guide

### Common Issues and Solutions

#### WhatsApp Integration Problems

**Issue**: Messages not being delivered
- **Check**: Phone number format (E.164 standard)
- **Verify**: WhatsApp Business API credentials
- **Monitor**: Delivery status webhooks
- **Review**: Message queue for stuck messages

**Issue**: Template rendering errors
- **Validate**: Template syntax and variable names
- **Test**: Template rendering with sample data
- **Check**: Variable data types and formatting

**Issue**: Rate limiting errors
- **Monitor**: API usage metrics
- **Implement**: Proper retry logic with exponential backoff
- **Scale**: Increase API limits if necessary

#### Database Connection Issues

**Issue**: Slow message processing
- **Check**: Database connection pool size
- **Monitor**: Query performance metrics
- **Optimize**: Database indexes for frequently accessed tables
- **Scale**: Database resources as needed

#### Frontend Integration Problems

**Issue**: API calls failing from frontend
- **Verify**: CORS configuration
- **Check**: Authentication token validity
- **Monitor**: Network request logs
- **Debug**: API endpoint accessibility

### Debugging Tools

The system includes comprehensive debugging capabilities:

- **Request Logging**: Detailed logging of all API requests
- **Message Tracking**: End-to-end message lifecycle tracking
- **Performance Metrics**: Real-time performance monitoring
- **Error Aggregation**: Centralized error collection and analysis

**Section sources**
- [test_api.py:1-100](file://backend/test_api.py#L1-L100)
- [api.js:100-200](file://frontend/src/services/api.js#L100-L200)

## Conclusion

The communication APIs provide a robust, scalable, and secure platform for healthcare messaging through WhatsApp integration. The system supports:

- **Comprehensive Messaging**: Text, template-based, and media messages
- **Reliable Delivery**: Queue management and retry mechanisms
- **Template System**: Reusable message templates with dynamic content
- **Real-time Tracking**: Delivery status monitoring and webhook support
- **Scalable Architecture**: Microservices design for high availability
- **Security**: Authentication, authorization, and data protection

The implementation follows best practices for API design, error handling, and performance optimization, making it suitable for production healthcare environments where reliable communication is critical.

Future enhancements may include:
- Multi-language support expansion
- Advanced analytics and reporting
- Integration with additional messaging platforms
- Enhanced security features for HIPAA compliance
- Mobile app push notifications