from datetime import datetime, timezone
import uuid
import logging

logger = logging.getLogger("whatsapp_service")

# In-memory + DB observer notification log
whatsapp_logs = [
    {
        "id": "wa-log-01",
        "event_trigger": "Prescription Signed",
        "recipient_type": "Patient",
        "recipient_name": "Ananya Deshmukh",
        "phone": "+91 98112 34567",
        "message": "Hello Ananya Deshmukh, Dr. Aditi Rao has issued a new prescription: Atorvastatin 20mg, Metoprolol Succinate 25mg, Nitroglycerin. Please visit the pharmacy to collect your medications.",
        "timestamp": "2026-07-23T10:46:00Z",
        "status": "Delivered"
    },
    {
        "id": "wa-log-02",
        "event_trigger": "Appointment Booked",
        "recipient_type": "Patient",
        "recipient_name": "Kavita Pillai",
        "phone": "+91 98987 65432",
        "message": "Hello Kavita Pillai, your appointment with Dr. Rajesh Sharma is confirmed for 2026-07-24 at 11:00 AM (Token #GEN-03).",
        "timestamp": "2026-07-23T12:00:00Z",
        "status": "Delivered"
    },
    {
        "id": "wa-log-03",
        "event_trigger": "Inpatient Admission",
        "recipient_type": "Emergency Contact",
        "recipient_name": "Sunita Verma (for Rohan Verma)",
        "phone": "+91 98234 56790",
        "message": "Notice: Rohan Verma has been admitted to Cardiovascular ICU, Bed #ICU-04. Attending Doctor: Dr. Aditi Rao.",
        "timestamp": "2026-07-22T14:30:00Z",
        "status": "Delivered"
    }
]

class WhatsAppNotificationEngine:
    @staticmethod
    async def notify_prescription_signed(patient_name: str, doctor_name: str, phone: str, medication_list: str):
        message = f"Hello {patient_name}, Dr. {doctor_name} has issued a new prescription: {medication_list}. Please visit the pharmacy to collect your medications."
        log_entry = {
            "id": f"wa-{uuid.uuid4().hex[:8]}",
            "event_trigger": "Prescription Signed",
            "recipient_type": "Patient",
            "recipient_name": patient_name,
            "phone": phone,
            "message": message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "Delivered"
        }
        whatsapp_logs.insert(0, log_entry)
        logger.info(f"[WhatsApp Engine Triggered] {message}")
        return log_entry

    @staticmethod
    async def notify_appointment_booked(patient_name: str, doctor_name: str, phone: str, date: str, time: str, token: str):
        message = f"Hello {patient_name}, your appointment with Dr. {doctor_name} is confirmed for {date} at {time} (Token #{token})."
        log_entry = {
            "id": f"wa-{uuid.uuid4().hex[:8]}",
            "event_trigger": "Appointment Booked",
            "recipient_type": "Patient",
            "recipient_name": patient_name,
            "phone": phone,
            "message": message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "Delivered"
        }
        whatsapp_logs.insert(0, log_entry)
        logger.info(f"[WhatsApp Engine Triggered] {message}")
        return log_entry

    @staticmethod
    async def notify_24h_reminder(patient_name: str, doctor_name: str, phone: str, time: str):
        message = f"Reminder: You have an upcoming appointment tomorrow at {time} with Dr. {doctor_name} at H1MS Hospital."
        log_entry = {
            "id": f"wa-{uuid.uuid4().hex[:8]}",
            "event_trigger": "24-Hour Reminder",
            "recipient_type": "Patient",
            "recipient_name": patient_name,
            "phone": phone,
            "message": message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "Delivered"
        }
        whatsapp_logs.insert(0, log_entry)
        logger.info(f"[WhatsApp Engine Triggered] {message}")
        return log_entry

    @staticmethod
    async def notify_lab_report_ready(patient_name: str, report_name: str, phone: str):
        message = f"Hello {patient_name}, your {report_name} test result is ready. View/download it in your patient portal or visit the hospital."
        log_entry = {
            "id": f"wa-{uuid.uuid4().hex[:8]}",
            "event_trigger": "Lab Report Ready",
            "recipient_type": "Patient",
            "recipient_name": patient_name,
            "phone": phone,
            "message": message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "Delivered"
        }
        whatsapp_logs.insert(0, log_entry)
        logger.info(f"[WhatsApp Engine Triggered] {message}")
        return log_entry

    @staticmethod
    async def notify_inpatient_admission(patient_name: str, emergency_contact_name: str, phone: str, ward_name: str, bed_number: str, doctor_name: str):
        message = f"Notice: {patient_name} has been admitted to {ward_name}, Bed #{bed_number}. Attending Doctor: Dr. {doctor_name}."
        log_entry = {
            "id": f"wa-{uuid.uuid4().hex[:8]}",
            "event_trigger": "Inpatient Admission",
            "recipient_type": "Emergency Contact",
            "recipient_name": f"{emergency_contact_name} (for {patient_name})",
            "phone": phone,
            "message": message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "Delivered"
        }
        whatsapp_logs.insert(0, log_entry)
        logger.info(f"[WhatsApp Engine Triggered] {message}")
        return log_entry

    @staticmethod
    async def notify_billing_receipt(patient_name: str, phone: str, invoice_no: str, amount: float):
        message = f"Payment Received: Invoice #{invoice_no} for ₹{amount:,.2f} has been processed. Thank you."
        log_entry = {
            "id": f"wa-{uuid.uuid4().hex[:8]}",
            "event_trigger": "Billing & Receipt",
            "recipient_type": "Patient / Sponsor",
            "recipient_name": patient_name,
            "phone": phone,
            "message": message,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "Delivered"
        }
        whatsapp_logs.insert(0, log_entry)
        logger.info(f"[WhatsApp Engine Triggered] {message}")
        return log_entry
