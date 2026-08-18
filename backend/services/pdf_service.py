import io
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch

def generate_prescription_pdf(rx: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    styles = getSampleStyleSheet()
    story = []

    # Title Banner
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontSize=20,
        leading=24,
        textColor=colors.HexColor('#0EA5E9'),
        alignment=0
    )
    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontSize=10,
        leading=13,
        textColor=colors.HexColor('#64748B')
    )

    story.append(Paragraph("<b>H1MS MULTISPECIALTY HOSPITAL</b>", title_style))
    story.append(Paragraph("124 Healthcare Boulevard, Medical District • Tel: +91 (022) 5550-9900 • EMR System", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0EA5E9'), spaceBefore=8, spaceAfter=12))

    # Patient & Doctor Info Table
    meta_data = [
        [
            Paragraph(f"<b>Patient Name:</b> {rx.get('patient_name', 'N/A')}", styles['Normal']),
            Paragraph(f"<b>UHID:</b> {rx.get('patient_uhid', 'N/A')}", styles['Normal'])
        ],
        [
            Paragraph(f"<b>Prescription ID:</b> {rx.get('id', 'N/A')}", styles['Normal']),
            Paragraph(f"<b>Date:</b> {rx.get('date', 'N/A')[:10]}", styles['Normal'])
        ],
        [
            Paragraph(f"<b>Attending Doctor:</b> {rx.get('doctor_name', 'Dr. Aditi Rao')}", styles['Normal']),
            Paragraph(f"<b>Department:</b> Cardiology / Internal Medicine", styles['Normal'])
        ]
    ]
    meta_table = Table(meta_data, colWidths=[3.5*inch, 3.5*inch])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F0F9FF')),
        ('PADDING', (0,0), (-1,-1), 8),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#BAE6FD')),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 16))

    # Rx Header
    rx_header_style = ParagraphStyle(
        'RxHeader',
        parent=styles['Heading2'],
        fontSize=16,
        leading=20,
        textColor=colors.HexColor('#0284C7')
    )
    story.append(Paragraph("<b>Rx — Prescribed Medications</b>", rx_header_style))
    story.append(Spacer(1, 8))

    # Medications Table
    med_headers = ["#", "Medication Name", "Dosage", "Frequency", "Duration", "Instructions"]
    med_table_data = [[Paragraph(f"<b>{h}</b>", styles['Normal']) for h in med_headers]]

    for idx, med in enumerate(rx.get('medications', []), 1):
        med_table_data.append([
            str(idx),
            Paragraph(f"<b>{med.get('name', '')}</b>", styles['Normal']),
            med.get('dosage', ''),
            med.get('frequency', ''),
            med.get('duration', ''),
            Paragraph(med.get('instructions', ''), styles['Normal'])
        ])

    med_table = Table(med_table_data, colWidths=[0.4*inch, 2.2*inch, 1.1*inch, 1.4*inch, 0.9*inch, 1.5*inch])
    med_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0EA5E9')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('PADDING', (0,0), (-1,-1), 6),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
    ]))
    story.append(med_table)
    story.append(Spacer(1, 30))

    # Signature Block
    sig_data = [
        ["", "Digitally Signed & Validated"],
        ["", f"<b>{rx.get('doctor_name', 'Dr. Aditi Rao')}</b>"],
        ["", "Medical Reg No: MCI-884920"]
    ]
    sig_table = Table(sig_data, colWidths=[4.5*inch, 2.5*inch])
    sig_table.setStyle(TableStyle([
        ('ALIGN', (1,0), (1,-1), 'RIGHT'),
        ('TEXTCOLOR', (1,0), (1,-1), colors.HexColor('#334155')),
    ]))
    story.append(sig_table)

    doc.build(story)
    pdf_bytes = buffer.getvalue()
    buffer.close()
    return pdf_bytes

def generate_invoice_pdf(invoice: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    styles = getSampleStyleSheet()
    story = []

    # Title
    title_style = ParagraphStyle('InvTitle', parent=styles['Heading1'], fontSize=20, leading=24, textColor=colors.HexColor('#0F172A'))
    story.append(Paragraph("<b>H1MS HOSPITAL - OFFICIAL INVOICE & RECEIPT</b>", title_style))
    story.append(Paragraph(f"Invoice Number: <b>{invoice.get('invoice_number', 'INV-001')}</b> | Status: <b>{invoice.get('status', 'Paid').upper()}</b>", styles['Normal']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#CBD5E1'), spaceBefore=8, spaceAfter=12))

    # Details
    det_data = [
        [Paragraph(f"<b>Billed To:</b> {invoice.get('patient_name')}", styles['Normal']), Paragraph(f"<b>Date:</b> {invoice.get('date', '')[:10]}", styles['Normal'])],
        [Paragraph(f"<b>UHID:</b> {invoice.get('patient_uhid')}", styles['Normal']), Paragraph(f"<b>Payment Mode:</b> {invoice.get('payment_mode', 'UPI/Cash')}", styles['Normal'])]
    ]
    det_table = Table(det_data, colWidths=[3.5*inch, 3.5*inch])
    det_table.setStyle(TableStyle([('PADDING', (0,0), (-1,-1), 4)]))
    story.append(det_table)
    story.append(Spacer(1, 12))

    # Items
    item_headers = ["#", "Service / Item Description", "Qty", "Rate (₹)", "Amount (₹)"]
    table_data = [[Paragraph(f"<b>{h}</b>", styles['Normal']) for h in item_headers]]

    for i, item in enumerate(invoice.get('items', []), 1):
        table_data.append([
            str(i),
            Paragraph(item.get('description', ''), styles['Normal']),
            str(item.get('qty', 1)),
            f"₹{item.get('rate', 0):,.2f}",
            f"₹{item.get('amount', 0):,.2f}"
        ])

    items_table = Table(table_data, colWidths=[0.5*inch, 3.8*inch, 0.7*inch, 1.0*inch, 1.0*inch])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1E293B')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(items_table)
    story.append(Spacer(1, 12))

    # Totals
    total_data = [
        ["Subtotal:", f"₹{invoice.get('subtotal', 0):,.2f}"],
        ["Tax (5% GST):", f"₹{invoice.get('tax', 0):,.2f}"],
        ["Discount:", f"-₹{invoice.get('discount', 0):,.2f}"],
        ["Grand Total:", f"₹{invoice.get('total', 0):,.2f}"]
    ]
    tot_table = Table(total_data, colWidths=[5.5*inch, 1.5*inch])
    tot_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'RIGHT'),
        ('FONTNAME', (0,-1), (-1,-1), 'Helvetica-Bold'),
        ('PADDING', (0,0), (-1,-1), 4),
    ]))
    story.append(tot_table)

    doc.build(story)
    pdf_bytes = buffer.getvalue()
    buffer.close()
    return pdf_bytes

def generate_certificate_pdf(cert: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    styles = getSampleStyleSheet()
    story = []

    cert_type = cert.get('certificate_type', 'Medical Fitness Certificate').upper()

    title_style = ParagraphStyle('CertTitle', parent=styles['Heading1'], fontSize=22, leading=26, textColor=colors.HexColor('#0EA5E9'), alignment=1)
    story.append(Paragraph("<b>H1MS MULTISPECIALTY HOSPITAL</b>", title_style))
    story.append(Paragraph("OFFICIAL MEDICAL CERTIFICATE", ParagraphStyle('Sub', parent=styles['Heading2'], fontSize=14, alignment=1, textColor=colors.HexColor('#64748B'))))
    story.append(Spacer(1, 15))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor('#0EA5E9'), spaceBefore=4, spaceAfter=20))

    body_style = ParagraphStyle('BodyText', parent=styles['Normal'], fontSize=12, leading=20, alignment=4)

    content = f"""
    This is to certify that <b>{cert.get('patient_name')}</b> (UHID: <b>{cert.get('patient_uhid')}</b>), 
    aged <b>{cert.get('age', 'N/A')}</b> years, residing at <b>{cert.get('address', 'Registered Address')}</b>, 
    was examined by the undersigned medical authority on <b>{cert.get('date', '')[:10]}</b>.
    <br/><br/>
    <b>Certificate Category:</b> {cert_type}<br/>
    <b>Clinical Findings / Assessment:</b> {cert.get('findings', 'The patient was thoroughly evaluated and found to be in satisfactory physical condition.')}<br/>
    <b>Recommendation / Period:</b> {cert.get('recommendation', 'Fit to resume duty / normal routine.')}
    <br/><br/>
    This certificate is issued for official purposes only upon the request of the patient.
    """

    story.append(Paragraph(content, body_style))
    story.append(Spacer(1, 40))

    sig_data = [
        [Paragraph(f"<b>Issued Date:</b> {cert.get('date', '')[:10]}", styles['Normal']), Paragraph(f"<b>Dr. {cert.get('doctor_name', 'Aditi Rao')}</b><br/>Authorized Medical Officer", styles['Normal'])]
    ]
    sig_table = Table(sig_data, colWidths=[3.5*inch, 3.5*inch])
    story.append(sig_table)

    doc.build(story)
    pdf_bytes = buffer.getvalue()
    buffer.close()
    return pdf_bytes

def generate_lab_report_pdf(report: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    styles = getSampleStyleSheet()
    story = []

    title_style = ParagraphStyle('LabTitle', parent=styles['Heading1'], fontSize=18, leading=22, textColor=colors.HexColor('#0284C7'))
    story.append(Paragraph("<b>H1MS LABORATORY & RADIOLOGY DIAGNOSTICS</b>", title_style))
    story.append(Paragraph(f"Test Name: <b>{report.get('test_name')}</b> | Category: <b>{report.get('category')}</b>", styles['Normal']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#0284C7'), spaceBefore=6, spaceAfter=12))

    table_headers = ["Parameter", "Measured Value", "Reference Range", "Status"]
    t_data = [[Paragraph(f"<b>{h}</b>", styles['Normal']) for h in table_headers]]

    for res in report.get('results', []):
        t_data.append([
            res.get('parameter', ''),
            res.get('value', ''),
            res.get('reference', ''),
            res.get('status', 'Normal')
        ])

    rep_table = Table(t_data, colWidths=[2.5*inch, 1.8*inch, 1.7*inch, 1.0*inch])
    rep_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#F0F9FF')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('PADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(rep_table)
    story.append(Spacer(1, 15))
    story.append(Paragraph(f"<b>Pathologist / Doctor Signature:</b> {report.get('signed_by', 'Dr. Aditi Rao')}", styles['Normal']))

    doc.build(story)
    pdf_bytes = buffer.getvalue()
    buffer.close()
    return pdf_bytes

def generate_discharge_pdf(discharge: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    styles = getSampleStyleSheet()
    story = []

    title_style = ParagraphStyle('DischargeTitle', parent=styles['Heading1'], fontSize=20, leading=24, textColor=colors.HexColor('#0EA5E9'), alignment=1)
    story.append(Paragraph("<b>H1MS MULTISPECIALTY HOSPITAL</b>", title_style))
    story.append(Paragraph("INPATIENT DISCHARGE SUMMARY", ParagraphStyle('Sub', parent=styles['Heading2'], fontSize=12, alignment=1, textColor=colors.HexColor('#64748B'))))
    story.append(Spacer(1, 10))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#0EA5E9'), spaceBefore=4, spaceAfter=14))

    meta_data = [
        [Paragraph(f"<b>Patient:</b> {discharge.get('patient_name', 'N/A')}", styles['Normal']), Paragraph(f"<b>UHID:</b> {discharge.get('patient_uhid', 'N/A')}", styles['Normal'])],
        [Paragraph(f"<b>Admission Date:</b> {discharge.get('admission_date', 'N/A')}", styles['Normal']), Paragraph(f"<b>Discharge Date:</b> {discharge.get('discharge_date', 'N/A')}", styles['Normal'])],
        [Paragraph(f"<b>Ward / Bed:</b> {discharge.get('ward', 'General')} ({discharge.get('bed_number', 'N/A')})", styles['Normal']), Paragraph(f"<b>Attending Doctor:</b> {discharge.get('doctor_name', 'Dr. Aditi Rao')}", styles['Normal'])]
    ]
    meta_table = Table(meta_data, colWidths=[3.5*inch, 3.5*inch])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('PADDING', (0,0), (-1,-1), 6),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 14))

    body_style = ParagraphStyle('SectionText', parent=styles['Normal'], fontSize=10, leading=15)
    story.append(Paragraph(f"<b>Final Diagnosis:</b><br/>{discharge.get('diagnosis', 'Condition stabilized.')}", body_style))
    story.append(Spacer(1, 10))
    story.append(Paragraph(f"<b>Treatment Summary / Procedures Performed:</b><br/>{discharge.get('treatment_summary', 'Conservative medical management administered.')}", body_style))
    story.append(Spacer(1, 10))
    story.append(Paragraph(f"<b>Discharge Condition & Instructions:</b><br/>{discharge.get('discharge_instructions', 'Patient discharged in stable condition. Continue prescribed medications and follow up as advised.')}", body_style))
    story.append(Spacer(1, 30))

    sig_data = [
        [Paragraph("<b>Authorized Signature:</b> _______________________", styles['Normal']), Paragraph(f"<b>Dr. {discharge.get('doctor_name', 'Aditi Rao')}</b><br/>Department Chief", styles['Normal'])]
    ]
    story.append(Table(sig_data, colWidths=[3.5*inch, 3.5*inch]))

    doc.build(story)
    pdf_bytes = buffer.getvalue()
    buffer.close()
    return pdf_bytes

