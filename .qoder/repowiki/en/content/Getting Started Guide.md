# Getting Started Guide

<cite>
**Referenced Files in This Document**
- [backend/main.py](file://backend/main.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/database.py](file://backend/database.py)
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)
</cite>

## Table of Contents
1. Introduction
2. Project Structure
3. Prerequisites
4. Installation
5. Environment Setup
6. Running the Development Servers
7. Creating an Admin Account and First Login
8. Verification Steps
9. Troubleshooting Guide
10. Advanced Configuration
11. Conclusion

## Introduction
This guide helps you set up, configure, and run H1MS2 Healthcare Management System locally. You will install dependencies for both frontend and backend, configure environment variables, start development servers, create your first admin account, and verify that everything works as expected. The guide is written for developers new to the system while including advanced configuration options for experienced users.

## Project Structure
H1MS2 is a two-part application:
- Backend (Python): Provides APIs, services, and database integration.
- Frontend (Node.js/React): Provides the user interface and client-side logic.

```mermaid
graph TB
subgraph "Frontend"
F_pkg["package.json"]
F_app["App.js"]
F_index["index.js"]
F_html["public/index.html"]
end
subgraph "Backend"
B_main["main.py"]
B_reqs["requirements.txt"]
B_db["database.py"]
end
F_app --> |"HTTP API calls"| B_main
F_index --> F_app
F_pkg --> F_index
F_html --> F_index
B_main --> B_db
```

**Diagram sources**
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)
- [backend/main.py](file://backend/main.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/database.py](file://backend/database.py)

**Section sources**
- [frontend/package.json](file://frontend/package.json)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)
- [frontend/public/index.html](file://frontend/public/index.html)
- [backend/main.py](file://backend/main.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/database.py](file://backend/database.py)

## Prerequisites
Ensure your machine meets these requirements before proceeding:
- Node.js (LTS recommended)
- Python runtime (version compatible with the backend dependencies)
- A modern web browser
- Git (optional, for cloning or version control)

Verify installations by running standard commands for each tool in your terminal. If any are missing, install them from official sources.

**Section sources**
- [backend/requirements.txt](file://backend/requirements.txt)
- [frontend/package.json](file://frontend/package.json)

## Installation
Follow these steps to install dependencies for both parts of the application.

### Backend (Python)
1. Navigate to the backend directory.
2. Install required packages using the Python package manager with the provided requirements file.
3. Confirm installation completes without errors.

### Frontend (Node.js)
1. Navigate to the frontend directory.
2. Install Node.js dependencies using the Node.js package manager.
3. Ensure the installation finishes successfully.

**Section sources**
- [backend/requirements.txt](file://backend/requirements.txt)
- [frontend/package.json](file://frontend/package.json)

## Environment Setup
Configure environment variables to connect the frontend to the backend and customize behavior.

- Backend environment variables:
  - Set database connection parameters if applicable.
  - Configure service-specific settings (for example, PDF generation or messaging integrations).
  - Define security-related values such as secret keys and token lifetimes.

- Frontend environment variables:
  - Point the frontend to the backend API base URL so requests reach the correct server during development.
  - Adjust feature flags or UI behaviors if needed.

Create environment files in their respective directories and populate them with the necessary key-value pairs. Refer to the backend and frontend entry points for variable names used at startup.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)

## Running the Development Servers
Start both servers concurrently to develop and test the full application.

- Start the backend server:
  - Run the Python application from the backend directory.
  - Verify it starts and listens on the expected port.

- Start the frontend development server:
  - Run the Node.js development server from the frontend directory.
  - Open the local development URL in your browser.

- Validate connectivity:
  - Ensure the frontend can reach the backend API endpoint configured via environment variables.
  - Check the browser console and network tab for successful API responses.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [frontend/src/App.js](file://frontend/src/App.js)
- [frontend/src/index.js](file://frontend/src/index.js)

## Creating an Admin Account and First Login
After starting the servers, create an initial administrator account and log in for the first time.

- Create admin account:
  - Use the appropriate backend endpoint or initialization script to register an admin user.
  - Provide required fields such as username, email, and password.

- First login:
  - Open the frontend login page.
  - Enter the admin credentials created above.
  - Upon success, you should be redirected to the admin dashboard.

If the system provides a default admin setup routine, follow its prompts to initialize the first account.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [frontend/src/App.js](file://frontend/src/App.js)

## Verification Steps
Confirm that the installation is working correctly with these checks:

- Backend health:
  - Access the backend health or status endpoint (if available) to ensure the server responds.
  - Verify database connectivity by checking logs or performing a simple query.

- Frontend functionality:
  - Load the login page and confirm it renders without errors.
  - Log in with the admin account and navigate to the admin dashboard.

- API integration:
  - Inspect network requests in the browser to ensure they target the correct backend URL.
  - Confirm responses return expected data structures.

- Services:
  - If enabled, test optional services like PDF generation or messaging integrations through relevant endpoints.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [frontend/src/App.js](file://frontend/src/App.js)

## Troubleshooting Guide
Common issues and resolutions:

- Dependency installation fails:
  - Ensure Node.js and Python versions match project expectations.
  - Clear caches and reinstall dependencies.

- Backend does not start:
  - Check environment variables for database and service configurations.
  - Review error logs for missing modules or invalid settings.

- Frontend cannot reach backend:
  - Verify the API base URL environment variable points to the correct backend address and port.
  - Ensure CORS is configured appropriately if cross-origin requests are involved.

- Login fails:
  - Confirm admin account creation succeeded.
  - Check credentials and session/token handling in the frontend context.

- Database connection errors:
  - Validate connection strings, credentials, and network access.
  - Ensure the database service is running and reachable.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/database.py](file://backend/database.py)
- [frontend/src/App.js](file://frontend/src/App.js)

## Advanced Configuration
For experienced users, consider these customization options:

- Backend:
  - Adjust concurrency settings and worker processes for performance tuning.
  - Enable detailed logging and request tracing for debugging.
  - Configure external integrations such as PDF generation or messaging services.

- Frontend:
  - Customize build flags and optimization settings.
  - Integrate analytics or monitoring tools via environment variables.
  - Extend authentication flows or add role-based features.

- Security:
  - Rotate secrets and tokens regularly.
  - Enforce HTTPS in production environments.
  - Apply rate limiting and input validation policies.

**Section sources**
- [backend/main.py](file://backend/main.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [frontend/package.json](file://frontend/package.json)

## Conclusion
You have installed, configured, and verified H1MS2 Healthcare Management System. You can now create admin accounts, log in, and explore the dashboards. For ongoing development, use the troubleshooting tips and advanced configuration options to tailor the system to your needs.