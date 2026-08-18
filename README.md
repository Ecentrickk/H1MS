# H1MS - Hospital Management & EMR System

A comprehensive Hospital Information and Management System (HIMS) with Electronic Medical Records (EMR), role-based dashboards, and automated communication.

---

## 🏥 Features

- **Role-Based Access Control (RBAC):** Dedicated workspaces for Admin, Doctor, Receptionist, Pharmacist, and Accountant.
- **Electronic Medical Records (EMR):** Unified patient profiles, clinical notes, diagnosis tracking, prescription management, and appointment history.
- **Pharmacy & Dispensation:** Automated medication ordering, inventory tracking, and dosage instructions.
- **Billing & Invoicing:** Automatic invoice generation, payment status tracking, and printable PDF invoices.
- **WhatsApp Notification Service:** Automated updates for appointments, billing, prescriptions, and lab test results.
- **PDF Report Generation:** Clean medical receipts and reports powered by ReportLab.

---

## 🛠️ Tech Stack

### Backend
- **Framework:** FastAPI (Python 3.10+)
- **Database:** MongoDB (Motor async driver)
- **Authentication:** JWT (JSON Web Tokens) with bcrypt password hashing
- **PDF Generation:** ReportLab
- **Asynchronous Tasks:** Background tasks for notifications and audits

### Frontend
- **Framework:** React.js
- **Styling:** Tailwind CSS (with Dark/Light clinical UI themes)
- **Icons:** Lucide React / Heroicons
- **HTTP Client:** Axios with JWT interceptors
- **Routing:** React Router v6

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- MongoDB instance (local or MongoDB Atlas)

---

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   # Windows
   python -m venv venv
   .\venv\Scripts\activate

   # Linux/macOS
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   *Configure your MongoDB connection URL and JWT secret in `.env`.*

5. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   API Documentation will be available at `http://localhost:8000/docs`.

---

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The app will run at `http://localhost:3000`.

---

## 👥 Default Roles & Credentials

Seed or initialize the admin account via the backend configuration:
- **Admin Email:** `admin@h1ms.hospital`
- **Default Password:** `admin@123` *(Remember to change this in production!)*

---

## 📄 License
This project is licensed under the MIT License.
