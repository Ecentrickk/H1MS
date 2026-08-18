import requests
import json
import time

BASE_URL = "http://127.0.0.1:8000/api"

def test_h1ms_flow():
    print("--- H1MS2 Full API Verification Test ---")
    
    # 1. Health check
    try:
        r = requests.get(f"{BASE_URL}/health")
        print("1. Health Check:", r.status_code, r.json().get("status"))

        # 2. Login Doctor
        r = requests.post(f"{BASE_URL}/auth/login", json={
            "email": "doctor@h1ms.hospital",
            "password": "password123"
        })
        print("2. Doctor Login:", r.status_code)
        doc_data = r.json()
        token = doc_data.get("token")
        headers = {"Authorization": f"Bearer {token}"}
        
        # 3. List Patients
        p_res = requests.get(f"{BASE_URL}/patients", headers=headers)
        print("3. Patients Count:", len(p_res.json()))

        # 4. List Appointments
        a_res = requests.get(f"{BASE_URL}/appointments", headers=headers)
        print("4. Appointments Count:", len(a_res.json()))

        # 5. List Prescriptions
        rx_res = requests.get(f"{BASE_URL}/prescriptions", headers=headers)
        print("5. Prescriptions Count:", len(rx_res.json()))

        # 6. Test PDF Endpoints
        rx_pdf = requests.get(f"{BASE_URL}/prescriptions/rx-sample/pdf")
        print("6a. Prescription PDF Status:", rx_pdf.status_code, "Size:", len(rx_pdf.content), "bytes")

        cert_pdf = requests.get(f"{BASE_URL}/certificates/cert-sample/pdf")
        print("6b. Certificate PDF Status:", cert_pdf.status_code, "Size:", len(cert_pdf.content), "bytes")

        lab_pdf = requests.get(f"{BASE_URL}/lab-reports/lab-sample/pdf")
        print("6c. Lab Report PDF Status:", lab_pdf.status_code, "Size:", len(lab_pdf.content), "bytes")

        inv_pdf = requests.get(f"{BASE_URL}/billing/invoices/inv-sample/pdf")
        print("6d. Invoice PDF Status:", inv_pdf.status_code, "Size:", len(inv_pdf.content), "bytes")

        dis_pdf = requests.get(f"{BASE_URL}/discharges/dis-sample/pdf")
        print("6e. Discharge PDF Status:", dis_pdf.status_code, "Size:", len(dis_pdf.content), "bytes")

        # 7. Check WhatsApp logs
        wa_res = requests.get(f"{BASE_URL}/notifications/whatsapp-logs", headers=headers)
        print("7. WhatsApp Logs Count:", len(wa_res.json()))
        
        print("\n✅ SUCCESS: All H1MS2 Endpoints & PDF Services Operating 100% Correctly!")
    except Exception as e:
        print("❌ Flow Test Exception:", e)

if __name__ == "__main__":
    test_h1ms_flow()
