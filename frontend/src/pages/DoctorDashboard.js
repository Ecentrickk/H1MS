import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  FileText, FlaskConical, Award, Plus, Send,
  Download, User, Bed, AlertTriangle, Loader2, Search, CalendarCheck, X, Trash2
} from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

export const DoctorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('queue');
  const [loading, setLoading] = useState(true);

  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientTimeline, setPatientTimeline] = useState([]);
  const [timelineLoading, setTimelineLoading] = useState(false);
  const [availableBeds, setAvailableBeds] = useState([]);

  const [activeAppointment, setActiveAppointment] = useState(null);
  const [showConsultForm, setShowConsultForm] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [icdCode, setIcdCode] = useState('');
  const [notes, setNotes] = useState('');
  const [convertToIpd, setConvertToIpd] = useState(false);
  const [wardName, setWardName] = useState('');
  const [bedNumber, setBedNumber] = useState('');
  const [savingConsult, setSavingConsult] = useState(false);

  const [meds, setMeds] = useState([{ name: '', dosage: '', frequency: 'Once daily (OD)', duration: '7 Days', instructions: 'After meals' }]);
  const [issuingRx, setIssuingRx] = useState(false);

  const [testName, setTestName] = useState('');
  const [testCategory, setTestCategory] = useState('Biochemistry');
  const [orderingLab, setOrderingLab] = useState(false);

  const [certType, setCertType] = useState('Medical Fitness Certificate');
  const [certFindings, setCertFindings] = useState('');
  const [certRec, setCertRec] = useState('');
  const [issuingCert, setIssuingCert] = useState(false);

  const [patientSearch, setPatientSearch] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [aptRes, patRes] = await Promise.all([
        api.get('/appointments', { params: { doctor_id: user?.id } }),
        api.get('/patients')
      ]);
      setAppointments(aptRes.data);
      setPatients(patRes.data);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const fetchTimeline = async (patientId) => {
    setTimelineLoading(true);
    try {
      const res = await api.get(`/patients/${patientId}/timeline`);
      setPatientTimeline(res.data);
    } catch { setPatientTimeline([]); }
    finally { setTimelineLoading(false); }
  };

  const fetchBeds = async () => {
    try {
      const res = await api.get('/beds', { params: { status: 'Available' } });
      setAvailableBeds(res.data);
    } catch { setAvailableBeds([]); }
  };

  const selectPatient = (patient) => {
    setSelectedPatient(patient);
    if (patient) fetchTimeline(patient.id);
  };

  const startConsultation = (apt) => {
    const patient = patients.find(p => p.id === apt.patient_id);
    selectPatient(patient || null);
    setActiveAppointment(apt);
    setShowConsultForm(true);
    setSymptoms(''); setDiagnosis(''); setIcdCode(''); setNotes('');
    setConvertToIpd(false); setWardName(''); setBedNumber('');
    fetchBeds();
    api.patch(`/appointments/${apt.id}/status`, { status: 'In Progress' }).catch(() => {});
  };

  const handleSaveConsultation = async (e) => {
    e.preventDefault();
    if (!selectedPatient) return toast.error('Select a patient first');
    if (!symptoms.trim() || !diagnosis.trim()) return toast.error('Symptoms and Diagnosis are required');
    setSavingConsult(true);
    try {
      await api.post('/consultations', {
        patient_id: selectedPatient.id,
        appointment_id: activeAppointment?.id || null,
        symptoms, diagnosis, icd_code: icdCode, clinical_notes: notes,
        convert_to_ipd: convertToIpd,
        ward_name: convertToIpd ? wardName : null,
        bed_number: convertToIpd ? bedNumber : null
      });
      toast.success(convertToIpd ? 'Consultation saved & patient admitted' : 'Consultation saved');
      setShowConsultForm(false);
      setActiveAppointment(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to save consultation');
    } finally { setSavingConsult(false); }
  };

  const updateMed = (idx, field, value) => setMeds(prev => prev.map((m, i) => i === idx ? { ...m, [field]: value } : m));
  const removeMed = (idx) => setMeds(prev => prev.filter((_, i) => i !== idx));
  const addMed = () => setMeds(prev => [...prev, { name: '', dosage: '', frequency: 'Once daily (OD)', duration: '7 Days', instructions: 'After meals' }]);

  const handleIssueRx = async () => {
    if (!selectedPatient) return toast.error('Select a patient');
    const validMeds = meds.filter(m => m.name.trim());
    if (validMeds.length === 0) return toast.error('Add at least one medication');
    setIssuingRx(true);
    try {
      const res = await api.post('/prescriptions', { patient_id: selectedPatient.id, medications: validMeds });
      toast.success('Prescription issued');
      window.open(`${BACKEND_URL}/api/prescriptions/${res.data.id}/pdf`, '_blank');
      setMeds([{ name: '', dosage: '', frequency: 'Once daily (OD)', duration: '7 Days', instructions: 'After meals' }]);
      fetchTimeline(selectedPatient.id);
    } catch { toast.error('Failed to issue prescription'); }
    finally { setIssuingRx(false); }
  };

  const handleOrderLab = async () => {
    if (!selectedPatient) return toast.error('Select a patient');
    if (!testName.trim()) return toast.error('Enter a test name');
    setOrderingLab(true);
    try {
      await api.post('/lab-reports', { patient_id: selectedPatient.id, test_name: testName, category: testCategory });
      toast.success(`Lab test ordered: ${testName}`);
      setTestName('');
      fetchTimeline(selectedPatient.id);
    } catch { toast.error('Failed to order lab test'); }
    finally { setOrderingLab(false); }
  };

  const handleIssueCert = async () => {
    if (!selectedPatient) return toast.error('Select a patient');
    if (!certFindings.trim()) return toast.error('Enter clinical findings');
    setIssuingCert(true);
    try {
      const res = await api.post('/certificates', {
        patient_id: selectedPatient.id, certificate_type: certType,
        findings: certFindings, recommendation: certRec
      });
      toast.success('Certificate issued');
      window.open(`${BACKEND_URL}/api/certificates/${res.data.id}/pdf`, '_blank');
      setCertFindings(''); setCertRec('');
    } catch { toast.error('Failed to issue certificate'); }
    finally { setIssuingCert(false); }
  };

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
    p.uhid.toLowerCase().includes(patientSearch.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Clinical Workspace</h1>
          <p className="text-xs text-zinc-400 mt-0.5">{user?.name} · {user?.department}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search patient..."
              value={patientSearch}
              onChange={(e) => setPatientSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600 w-40"
            />
          </div>
          <select
            value={selectedPatient?.id || ''}
            onChange={(e) => { const found = patients.find(p => p.id === e.target.value); selectPatient(found || null); }}
            className="px-2 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
          >
            <option value="">Select Patient</option>
            {filteredPatients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'queue', label: 'Queue', icon: CalendarCheck },
          { id: 'rx', label: 'Prescription', icon: FileText },
          { id: 'labs', label: 'Lab Orders', icon: FlaskConical },
          { id: 'cert', label: 'Certificates', icon: Award },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b transition-colors ${
              activeTab === tab.id
                ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100'
                : 'border-transparent text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {/* Queue Tab */}
      {activeTab === 'queue' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4">
            <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Appointments</h2>
                <span className="text-[11px] text-zinc-400">{appointments.length}</span>
              </div>
              {appointments.length === 0 ? (
                <div className="p-8 text-center text-zinc-400 text-xs">No appointments found.</div>
              ) : (
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {appointments.map(apt => (
                    <div key={apt.id} className="px-4 py-3 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                      <div>
                        <p
                          className="text-xs font-medium text-zinc-900 dark:text-zinc-100 cursor-pointer hover:underline"
                          onClick={() => navigate(`/dashboard/patient/${apt.patient_id}`)}
                        >
                          {apt.patient_name}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">{apt.token_number} · {apt.time} · {apt.reason}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">{apt.status}</span>
                        {(apt.status === 'Scheduled' || apt.status === 'In Progress') && (
                          <button onClick={() => startConsultation(apt)}
                            className="px-2.5 py-1 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] font-medium hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors">
                            Consult
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Consultation Form */}
            {showConsultForm && (
              <div className="bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                    Consultation {activeAppointment ? `— ${activeAppointment.patient_name}` : ''}
                  </h2>
                  <button onClick={() => { setShowConsultForm(false); setActiveAppointment(null); }}
                    className="p-1 rounded text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <form onSubmit={handleSaveConsultation} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-500 mb-1">Symptoms *</label>
                    <textarea rows={2} value={symptoms} onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="Chief complaints and clinical presentation..."
                      className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-zinc-500 mb-1">Diagnosis *</label>
                      <input type="text" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)}
                        placeholder="Clinical diagnosis"
                        className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" required />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-zinc-500 mb-1">ICD-10</label>
                      <input type="text" value={icdCode} onChange={(e) => setIcdCode(e.target.value)} placeholder="e.g. I20.9"
                        className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-500 mb-1">Notes</label>
                    <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)}
                      placeholder="Treatment plan, observations..."
                      className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" />
                  </div>

                  {/* IPD */}
                  <div className="p-3 rounded-md border border-zinc-200 dark:border-zinc-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                        <Bed className="w-3.5 h-3.5" /> Convert to IPD
                      </span>
                      <input type="checkbox" checked={convertToIpd} onChange={(e) => setConvertToIpd(e.target.checked)}
                        className="w-3.5 h-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-500" />
                    </div>
                    {convertToIpd && (
                      <div className="grid grid-cols-2 gap-3">
                        <select value={wardName} onChange={(e) => { setWardName(e.target.value); setBedNumber(''); }}
                          className="p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs">
                          <option value="">Select Ward</option>
                          {[...new Set(availableBeds.map(b => b.ward))].map(w => <option key={w} value={w}>{w}</option>)}
                        </select>
                        <select value={bedNumber} onChange={(e) => setBedNumber(e.target.value)}
                          className="p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs">
                          <option value="">Select Bed</option>
                          {availableBeds.filter(b => b.ward === wardName).map(b => (
                            <option key={b.id} value={b.bed_number}>{b.bed_number} (₹{b.rate_per_day}/day)</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <button type="submit" disabled={savingConsult}
                    className="w-full py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 transition-colors flex items-center justify-center gap-2">
                    {savingConsult ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                    {savingConsult ? 'Saving...' : 'Save Consultation'}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Patient Panel */}
          <div className="space-y-4">
            {selectedPatient ? (
              <>
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-3">
                  <div>
                    <p
                      className="text-sm font-medium text-zinc-900 dark:text-zinc-100 cursor-pointer hover:underline"
                      onClick={() => navigate(`/dashboard/patient/${selectedPatient.id}`)}
                    >
                      {selectedPatient.name}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{selectedPatient.uhid} · {selectedPatient.age}Y · {selectedPatient.gender} · {selectedPatient.blood_group}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    {[
                      { label: 'BP', value: selectedPatient.vitals?.bp },
                      { label: 'Pulse', value: selectedPatient.vitals?.pulse },
                      { label: 'Temp', value: selectedPatient.vitals?.temp },
                      { label: 'SpO2', value: selectedPatient.vitals?.spo2 },
                    ].map(v => (
                      <div key={v.label} className="p-2 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                        <span className="text-zinc-400 block">{v.label}</span>
                        <span className="font-medium text-zinc-900 dark:text-zinc-100">{v.value || '—'}</span>
                      </div>
                    ))}
                  </div>
                  {selectedPatient.medical_history?.allergies?.length > 0 && (
                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                      <p className="text-[11px] font-medium text-zinc-500 mb-1 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Allergies
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.medical_history.allergies.map(a => (
                          <span key={a} className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-medium">{a}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedPatient.medical_history?.chronic_conditions?.length > 0 && (
                    <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                      <p className="text-[11px] font-medium text-zinc-500 mb-1">Conditions</p>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.medical_history.chronic_conditions.map(c => (
                          <span key={c} className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-medium">{c}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Timeline */}
                <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
                  <h3 className="text-[11px] font-medium text-zinc-400 mb-3">Timeline</h3>
                  {timelineLoading ? (
                    <div className="flex items-center gap-2 text-xs text-zinc-400"><Loader2 className="w-3 h-3 animate-spin" /> Loading...</div>
                  ) : patientTimeline.length === 0 ? (
                    <p className="text-[11px] text-zinc-400">No history.</p>
                  ) : (
                    <div className="space-y-2.5 max-h-56 overflow-y-auto">
                      {patientTimeline.map(item => (
                        <div key={item.id} className="flex gap-2">
                          <div className="flex flex-col items-center">
                            <div className="w-1.5 h-1.5 rounded-full mt-1 bg-zinc-400" />
                            <div className="w-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
                          </div>
                          <div className="pb-1">
                            <p className="text-[11px] font-medium text-zinc-900 dark:text-zinc-100">{item.title}</p>
                            <p className="text-[10px] text-zinc-400">{item.doctor} · {item.date?.split('T')[0]}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg border border-zinc-200 dark:border-zinc-800 text-center">
                <User className="w-6 h-6 mx-auto mb-2 text-zinc-300 dark:text-zinc-600" />
                <p className="text-xs text-zinc-400">Select a patient to view summary.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Prescription Tab */}
      {activeTab === 'rx' && (
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4 max-w-3xl">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
            Prescription — {selectedPatient?.name || 'No patient selected'}
          </h2>
          <div className="space-y-3">
            {meds.map((m, idx) => (
              <div key={idx} className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-medium text-zinc-400 mb-1">Medication *</label>
                    <input type="text" value={m.name} onChange={(e) => updateMed(idx, 'name', e.target.value)}
                      placeholder="e.g. Atorvastatin 20mg"
                      className="w-full p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-zinc-400 mb-1">Dosage</label>
                    <input type="text" value={m.dosage} onChange={(e) => updateMed(idx, 'dosage', e.target.value)}
                      placeholder="1 Tab" className="w-full p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-zinc-400 mb-1">Frequency</label>
                    <input type="text" value={m.frequency} onChange={(e) => updateMed(idx, 'frequency', e.target.value)}
                      className="w-full p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-zinc-400 mb-1">Duration</label>
                    <input type="text" value={m.duration} onChange={(e) => updateMed(idx, 'duration', e.target.value)}
                      className="w-full p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs" />
                  </div>
                  <div className="flex items-end gap-1.5">
                    <div className="flex-1">
                      <label className="block text-[10px] font-medium text-zinc-400 mb-1">Instructions</label>
                      <input type="text" value={m.instructions} onChange={(e) => updateMed(idx, 'instructions', e.target.value)}
                        className="w-full p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs" />
                    </div>
                    {meds.length > 1 && (
                      <button onClick={() => removeMed(idx)} className="p-1.5 rounded text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2">
            <button onClick={addMed} className="px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 text-xs font-medium flex items-center gap-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
            <button onClick={handleIssueRx} disabled={issuingRx}
              className="px-4 py-2 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 flex items-center gap-2 transition-colors">
              {issuingRx ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              {issuingRx ? 'Signing...' : 'Sign & Issue'}
            </button>
          </div>
        </div>
      )}

      {/* Lab Tab */}
      {activeTab === 'labs' && (
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4 max-w-lg">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
            Order Investigation — {selectedPatient?.name || 'No patient'}
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">Test Name *</label>
              <input type="text" value={testName} onChange={(e) => setTestName(e.target.value)}
                placeholder="e.g. Lipid Profile, Chest X-Ray..."
                className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">Category</label>
              <select value={testCategory} onChange={(e) => setTestCategory(e.target.value)}
                className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100">
                <option>Biochemistry</option>
                <option>Hematology</option>
                <option>Radiology X-Ray</option>
                <option>Cardiology Echo/ECG</option>
                <option>Microbiology</option>
                <option>Pathology</option>
              </select>
            </div>
            <button onClick={handleOrderLab} disabled={orderingLab}
              className="w-full py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors">
              {orderingLab ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FlaskConical className="w-3.5 h-3.5" />}
              {orderingLab ? 'Ordering...' : 'Order Test'}
            </button>
          </div>
        </div>
      )}

      {/* Certificates Tab */}
      {activeTab === 'cert' && (
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4 max-w-lg">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
            Issue Certificate — {selectedPatient?.name || 'No patient'}
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">Type</label>
              <select value={certType} onChange={(e) => setCertType(e.target.value)}
                className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100">
                <option>Medical Fitness Certificate</option>
                <option>Medical Leave Certificate</option>
                <option>Disability Evaluation Certificate</option>
                <option>Birth Certificate</option>
                <option>Death Certificate</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">Clinical Findings *</label>
              <textarea rows={2} value={certFindings} onChange={(e) => setCertFindings(e.target.value)}
                placeholder="Examination findings..."
                className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">Recommendation</label>
              <input type="text" value={certRec} onChange={(e) => setCertRec(e.target.value)}
                placeholder="e.g. Fit to resume duty"
                className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600" />
            </div>
            <button onClick={handleIssueCert} disabled={issuingCert}
              className="w-full py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors">
              {issuingCert ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              {issuingCert ? 'Issuing...' : 'Issue Certificate'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
