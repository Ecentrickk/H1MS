import os
import bcrypt
from datetime import datetime, timezone
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
db_name = os.environ.get('DB_NAME', 'h1ms_hospital')

client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

async def init_db():
    """Initializes collections and seeds demo data if database is empty."""
    # Check if users already exist
    user_count = await db.users.count_documents({})
    if user_count == 0:
        print("Seeding database with initial H1MS demo data...")

        # Seed Users
        users = [
            {
                "id": "usr-admin-01",
                "email": "admin@h1ms.hospital",
                "password_hash": hash_password("admin@123"),
                "name": "System Administrator",
                "role": "admin",
                "department": "Administration",
                "phone": "+91 98765 00001",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "usr-doc-01",
                "email": "doctor@h1ms.hospital",
                "password_hash": hash_password("password123"),
                "name": "Dr. Aditi Rao",
                "role": "doctor",
                "specialty": "Cardiology & Internal Medicine",
                "department": "Cardiology",
                "phone": "+91 98765 00002",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "usr-doc-02",
                "email": "dr.sharma@h1ms.hospital",
                "password_hash": hash_password("password123"),
                "name": "Dr. Rajesh Sharma",
                "role": "doctor",
                "specialty": "General Medicine & Pulmonology",
                "department": "General Medicine",
                "phone": "+91 98765 00003",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "usr-rec-01",
                "email": "reception@h1ms.hospital",
                "password_hash": hash_password("password123"),
                "name": "Priya Menon",
                "role": "receptionist",
                "department": "Front Desk & Admissions",
                "phone": "+91 98765 00004",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "usr-pharma-01",
                "email": "pharma@h1ms.hospital",
                "password_hash": hash_password("password123"),
                "name": "Ravi Kumar",
                "role": "pharmacist",
                "department": "Central Pharmacy",
                "phone": "+91 98765 00005",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "usr-acc-01",
                "email": "accounts@h1ms.hospital",
                "password_hash": hash_password("password123"),
                "name": "Sanjay Iyer",
                "role": "accountant",
                "department": "Billing & Finance",
                "phone": "+91 98765 00006",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "usr-nurse-01",
                "email": "nurse@h1ms.hospital",
                "password_hash": hash_password("password123"),
                "name": "Neha Sharma",
                "role": "nurse",
                "department": "Inpatient Care Unit",
                "phone": "+91 98765 00007",
                "active": True,
                "created_at": datetime.now(timezone.utc).isoformat()
            }
        ]
        await db.users.insert_many(users)

        # Seed Patients
        patients = [
            {
                "id": "pat-001",
                "uhid": "UHID-2026-8910",
                "reg_no": "REG-2026-001",
                "name": "Ananya Deshmukh",
                "age": 34,
                "gender": "Female",
                "blood_group": "O+",
                "phone": "+91 98112 34567",
                "email": "ananya.d@gmail.com",
                "national_id": "AADHAAR-8912-3456-7890",
                "address": "402 Sapphire Heights, MG Road, Mumbai",
                "emergency_contact": {
                    "name": "Vikram Deshmukh",
                    "relationship": "Spouse",
                    "phone": "+91 98112 34568"
                },
                "status": "OPD",
                "created_at": "2026-07-20T10:00:00Z",
                "vitals": {
                    "bp": "120/80 mmHg",
                    "pulse": "72 bpm",
                    "temp": "98.6 °F",
                    "spo2": "99%",
                    "weight": "62 kg",
                    "updated_at": "2026-07-23T09:30:00Z"
                },
                "medical_history": {
                    "chronic_conditions": ["Mild Asthma", "Hypertension"],
                    "allergies": ["Penicillin", "Sulfa drugs"],
                    "past_surgeries": ["Appendectomy (2018)"]
                }
            },
            {
                "id": "pat-002",
                "uhid": "UHID-2026-9045",
                "reg_no": "REG-2026-002",
                "name": "Rohan Verma",
                "age": 52,
                "gender": "Male",
                "blood_group": "A+",
                "phone": "+91 98234 56789",
                "email": "rohan.v@yahoo.com",
                "national_id": "AADHAAR-5543-2198-7654",
                "address": "12 Green Park Extension, New Delhi",
                "emergency_contact": {
                    "name": "Sunita Verma",
                    "relationship": "Wife",
                    "phone": "+91 98234 56790"
                },
                "status": "IPD",
                "ward_info": {
                    "ward": "Cardiovascular ICU",
                    "bed_number": "ICU-04",
                    "admission_date": "2026-07-22T14:30:00Z",
                    "attending_doctor": "Dr. Aditi Rao"
                },
                "created_at": "2026-07-22T14:00:00Z",
                "vitals": {
                    "bp": "135/88 mmHg",
                    "pulse": "84 bpm",
                    "temp": "99.1 °F",
                    "spo2": "96%",
                    "weight": "78 kg",
                    "updated_at": "2026-07-23T11:00:00Z"
                },
                "medical_history": {
                    "chronic_conditions": ["Type 2 Diabetes", "Coronary Artery Disease"],
                    "allergies": ["Latex"],
                    "past_surgeries": ["Stent placement (2022)"]
                }
            },
            {
                "id": "pat-003",
                "uhid": "UHID-2026-7731",
                "reg_no": "REG-2026-003",
                "name": "Kavita Pillai",
                "age": 28,
                "gender": "Female",
                "blood_group": "B+",
                "phone": "+91 98987 65432",
                "email": "kavita.pillai@gmail.com",
                "national_id": "AADHAAR-1122-3344-5566",
                "address": "88 Palm Beach Road, Kochi",
                "emergency_contact": {
                    "name": "Ramesh Pillai",
                    "relationship": "Father",
                    "phone": "+91 98987 65433"
                },
                "status": "OPD",
                "created_at": "2026-07-21T09:15:00Z",
                "vitals": {
                    "bp": "115/75 mmHg",
                    "pulse": "68 bpm",
                    "temp": "98.4 °F",
                    "spo2": "99%",
                    "weight": "55 kg",
                    "updated_at": "2026-07-21T09:20:00Z"
                },
                "medical_history": {
                    "chronic_conditions": [],
                    "allergies": ["Dust", "Pollen"],
                    "past_surgeries": []
                }
            }
        ]
        await db.patients.insert_many(patients)

        # Seed Appointments
        appointments = [
            {
                "id": "apt-101",
                "patient_id": "pat-001",
                "patient_name": "Ananya Deshmukh",
                "patient_uhid": "UHID-2026-8910",
                "patient_phone": "+91 98112 34567",
                "doctor_id": "usr-doc-01",
                "doctor_name": "Dr. Aditi Rao",
                "department": "Cardiology",
                "date": "2026-07-23",
                "time": "10:30 AM",
                "token_number": "CARD-05",
                "status": "Completed",
                "type": "OPD Consultation",
                "reason": "Chest tightness and palpitations",
                "created_at": "2026-07-23T08:00:00Z"
            },
            {
                "id": "apt-102",
                "patient_id": "pat-002",
                "patient_name": "Rohan Verma",
                "patient_uhid": "UHID-2026-9045",
                "patient_phone": "+91 98234 56789",
                "doctor_id": "usr-doc-01",
                "doctor_name": "Dr. Aditi Rao",
                "department": "Cardiology",
                "date": "2026-07-23",
                "time": "02:00 PM",
                "token_number": "CARD-09",
                "status": "In Progress",
                "type": "IPD Rounds",
                "reason": "Post-admission cardiac monitoring",
                "created_at": "2026-07-22T14:30:00Z"
            },
            {
                "id": "apt-103",
                "patient_id": "pat-003",
                "patient_name": "Kavita Pillai",
                "patient_uhid": "UHID-2026-7731",
                "patient_phone": "+91 98987 65432",
                "doctor_id": "usr-doc-02",
                "doctor_name": "Dr. Rajesh Sharma",
                "department": "General Medicine",
                "date": "2026-07-24",
                "time": "11:00 AM",
                "token_number": "GEN-03",
                "status": "Scheduled",
                "type": "Routine Followup",
                "reason": "Seasonal allergy consultation",
                "created_at": "2026-07-23T12:00:00Z"
            }
        ]
        await db.appointments.insert_many(appointments)

        # Seed Consultations
        consultations = [
            {
                "id": "cst-201",
                "patient_id": "pat-001",
                "appointment_id": "apt-101",
                "doctor_id": "usr-doc-01",
                "doctor_name": "Dr. Aditi Rao",
                "date": "2026-07-23T10:35:00Z",
                "symptoms": "Occasional sharp chest tightness during physical exertion, mild dizziness.",
                "diagnosis": "Angina Pectoris / Mild Stress-induced Ischemia",
                "icd_code": "I20.9",
                "clinical_notes": "ECG shows sinus rhythm with minor ST depression in lead V5. Recommended Stress Echo and Lipid Profile.",
                "converted_to_ipd": False
            }
        ]
        await db.consultations.insert_many(consultations)

        # Seed Prescriptions
        prescriptions = [
            {
                "id": "rx-301",
                "patient_id": "pat-001",
                "patient_name": "Ananya Deshmukh",
                "patient_uhid": "UHID-2026-8910",
                "consultation_id": "cst-201",
                "doctor_id": "usr-doc-01",
                "doctor_name": "Dr. Aditi Rao",
                "date": "2026-07-23T10:45:00Z",
                "medications": [
                    {
                        "name": "Atorvastatin 20mg",
                        "dosage": "1 Tablet",
                        "frequency": "Once daily at night (OD)",
                        "duration": "30 Days",
                        "instructions": "After dinner"
                    },
                    {
                        "name": "Metoprolol Succinate 25mg",
                        "dosage": "1 Tablet",
                        "frequency": "Once daily morning (OD)",
                        "duration": "30 Days",
                        "instructions": "Before breakfast"
                    },
                    {
                        "name": "Nitroglycerin 0.4mg Sublingual",
                        "dosage": "1 Spray/Pill",
                        "frequency": "As needed (PRN)",
                        "duration": "SOS",
                        "instructions": "Place under tongue if acute chest pain occurs"
                    }
                ],
                "status": "Dispensed",
                "signed": True,
                "signed_at": "2026-07-23T10:46:00Z"
            }
        ]
        await db.prescriptions.insert_many(prescriptions)

        # Seed Lab Reports
        lab_reports = [
            {
                "id": "lab-401",
                "patient_id": "pat-001",
                "patient_name": "Ananya Deshmukh",
                "patient_uhid": "UHID-2026-8910",
                "test_name": "Comprehensive Lipid Profile & Cardiac Enzymes",
                "category": "Biochemistry",
                "ordered_by": "Dr. Aditi Rao",
                "order_date": "2026-07-23T10:40:00Z",
                "status": "Completed",
                "results": [
                    {"parameter": "Total Cholesterol", "value": "228 mg/dL", "reference": "< 200 mg/dL", "status": "High"},
                    {"parameter": "HDL Cholesterol", "value": "48 mg/dL", "reference": "> 40 mg/dL", "status": "Normal"},
                    {"parameter": "LDL Cholesterol", "value": "152 mg/dL", "reference": "< 100 mg/dL", "status": "High"},
                    {"parameter": "Triglycerides", "value": "140 mg/dL", "reference": "< 150 mg/dL", "status": "Normal"},
                    {"parameter": "Troponin I", "value": "0.02 ng/mL", "reference": "< 0.04 ng/mL", "status": "Normal"}
                ],
                "notes": "Mild hypercholesterolemia. Cardiac enzymes within baseline normal limit.",
                "signed_by": "Dr. Aditi Rao",
                "signed_at": "2026-07-23T12:15:00Z"
            }
        ]
        await db.lab_reports.insert_many(lab_reports)

        # Seed Inventory
        inventory = [
            {"id": "inv-01", "name": "Atorvastatin 20mg", "category": "Medication", "quantity": 450, "unit": "Tablets", "reorder_level": 100, "price": 12.50, "expiry_date": "2027-08-31", "batch": "AT20-991"},
            {"id": "inv-02", "name": "Metoprolol Succinate 25mg", "category": "Medication", "quantity": 320, "unit": "Tablets", "reorder_level": 80, "price": 8.00, "expiry_date": "2027-05-15", "batch": "MT25-442"},
            {"id": "inv-03", "name": "Nitroglycerin Sublingual", "category": "Medication", "quantity": 90, "unit": "Bottles", "reorder_level": 30, "price": 145.00, "expiry_date": "2026-12-01", "batch": "NG04-118"},
            {"id": "inv-04", "name": "Surgical Gloves Latex Size 7.5", "category": "Surgical Supply", "quantity": 1200, "unit": "Pairs", "reorder_level": 300, "price": 18.00, "expiry_date": "2028-01-01", "batch": "GLV-75-01"},
            {"id": "inv-05", "name": "N95 Respirator Masks", "category": "PPE", "quantity": 650, "unit": "Pieces", "reorder_level": 200, "price": 45.00, "expiry_date": "2028-06-30", "batch": "PPE-N95-09"},
            {"id": "inv-06", "name": "IV Cannula 20G", "category": "Consumables", "quantity": 280, "unit": "Pieces", "reorder_level": 100, "price": 35.00, "expiry_date": "2027-11-20", "batch": "IVC-20G-33"}
        ]
        await db.inventory.insert_many(inventory)

        # Seed Invoices
        invoices = [
            {
                "id": "inv-501",
                "invoice_number": "INV-2026-0891",
                "patient_id": "pat-001",
                "patient_name": "Ananya Deshmukh",
                "patient_uhid": "UHID-2026-8910",
                "date": "2026-07-23T11:00:00Z",
                "items": [
                    {"description": "Specialist OPD Consultation (Cardiology)", "qty": 1, "rate": 800.0, "amount": 800.0},
                    {"description": "Lipid Profile & Cardiac Biochemistry Test", "qty": 1, "rate": 1200.0, "amount": 1200.0},
                    {"description": "Pharmacy Medication Package (Atorvastatin, Metoprolol, Nitroglycerin)", "qty": 1, "rate": 655.0, "amount": 655.0}
                ],
                "subtotal": 2655.0,
                "tax": 132.75,
                "discount": 0.0,
                "total": 2787.75,
                "status": "Paid",
                "payment_mode": "UPI / Card",
                "paid_at": "2026-07-23T11:15:00Z"
            },
            {
                "id": "inv-502",
                "invoice_number": "INV-2026-0892",
                "patient_id": "pat-002",
                "patient_name": "Rohan Verma",
                "patient_uhid": "UHID-2026-9045",
                "date": "2026-07-22T15:00:00Z",
                "items": [
                    {"description": "IPD Admission & Emergency Triaging Fee", "qty": 1, "rate": 2500.0, "amount": 2500.0},
                    {"description": "Cardiovascular ICU Bed Charge (2 Days)", "qty": 2, "rate": 6000.0, "amount": 12000.0},
                    {"description": "Continuous Cardiac Telemetry Monitoring", "qty": 2, "rate": 1500.0, "amount": 3000.0}
                ],
                "subtotal": 17500.0,
                "tax": 875.0,
                "discount": 1000.0,
                "total": 17375.0,
                "status": "Partially Paid",
                "payment_mode": "Insurance Deposit (HDFC Ergo)",
                "paid_amount": 10000.0,
                "due_amount": 7375.0
            }
        ]
        await db.invoices.insert_many(invoices)

        # Seed Ward Beds
        beds = [
            {"id": "bed-101", "ward": "Cardiovascular ICU", "bed_number": "ICU-01", "status": "Available", "rate_per_day": 6000},
            {"id": "bed-102", "ward": "Cardiovascular ICU", "bed_number": "ICU-02", "status": "Maintenance", "rate_per_day": 6000},
            {"id": "bed-103", "ward": "Cardiovascular ICU", "bed_number": "ICU-03", "status": "Available", "rate_per_day": 6000},
            {"id": "bed-104", "ward": "Cardiovascular ICU", "bed_number": "ICU-04", "status": "Occupied", "patient_id": "pat-002", "patient_name": "Rohan Verma", "rate_per_day": 6000},
            {"id": "bed-201", "ward": "General Male Ward", "bed_number": "GMW-01", "status": "Available", "rate_per_day": 1500},
            {"id": "bed-202", "ward": "General Male Ward", "bed_number": "GMW-02", "status": "Available", "rate_per_day": 1500},
            {"id": "bed-301", "ward": "Deluxe Private Ward", "bed_number": "DPW-101", "status": "Available", "rate_per_day": 4500},
            {"id": "bed-302", "ward": "Deluxe Private Ward", "bed_number": "DPW-102", "status": "Available", "rate_per_day": 4500}
        ]
        await db.beds.insert_many(beds)

        # Seed Service Tariffs
        tariffs = [
            {"id": "trf-01", "code": "SRV-OPD-01", "name": "General OPD Consultation", "category": "Consultation", "price": 500.0},
            {"id": "trf-02", "code": "SRV-OPD-02", "name": "Specialist / Super-Specialist OPD", "category": "Consultation", "price": 800.0},
            {"id": "trf-03", "code": "SRV-LAB-01", "name": "Complete Blood Count (CBC)", "category": "Laboratory", "price": 450.0},
            {"id": "trf-04", "code": "SRV-LAB-02", "name": "Comprehensive Lipid Profile", "category": "Laboratory", "price": 1200.0},
            {"id": "trf-05", "code": "SRV-RAD-01", "name": "Chest X-Ray PA View", "category": "Radiology", "price": 650.0},
            {"id": "trf-06", "code": "SRV-RAD-02", "name": "2D Echocardiogram (Echo)", "category": "Radiology", "price": 2400.0},
            {"id": "trf-07", "code": "SRV-BED-01", "name": "ICU Bed Per Day", "category": "Room Charge", "price": 6000.0},
            {"id": "trf-08", "code": "SRV-BED-02", "name": "General Ward Bed Per Day", "category": "Room Charge", "price": 1500.0}
        ]
        await db.tariffs.insert_many(tariffs)

        # Seed Audit Logs
        audit_logs = [
            {
                "id": "log-01",
                "timestamp": "2026-07-23T08:00:00Z",
                "user_name": "System Administrator",
                "user_role": "admin",
                "action": "SYSTEM_STARTUP",
                "details": "H1MS core database initialized with default clinical tariffs and role permissions.",
                "status": "Success"
            },
            {
                "id": "log-02",
                "timestamp": "2026-07-23T10:46:00Z",
                "user_name": "Dr. Aditi Rao",
                "user_role": "doctor",
                "action": "PRESCRIPTION_SIGNED",
                "details": "Digital e-Prescription #rx-301 issued and cryptographically signed for patient UHID-2026-8910.",
                "status": "Success"
            },
            {
                "id": "log-03",
                "timestamp": "2026-07-23T11:15:00Z",
                "user_name": "Sanjay Iyer",
                "user_role": "accountant",
                "action": "PAYMENT_PROCESSED",
                "details": "Receipt generated for Invoice #INV-2026-0891 (₹2,787.75) via UPI.",
                "status": "Success"
            }
        ]
        await db.audit_logs.insert_many(audit_logs)

        print("H1MS Demo Data Seeded Successfully!")
