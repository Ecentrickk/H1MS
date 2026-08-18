import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Activity, FileText, FlaskConical, Receipt,
  Calendar, Bed, CheckCircle, Phone, Mail,
  Download, Stethoscope, Loader2
} from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

export const UnifiedPatientProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const patientId = id || 'pat-001';

  const [patient, setPatient] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [labReports, setLabReports] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Vitals modal
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [bp, setBp] = useState('120/80 mmHg');
  const [pulse, setPulse] = useState('74 bpm');
  const [temp, setTemp] = useState('98.6 °F');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [patRes, tlRes, rxRes, labRes, invRes] = await Promise.all([
          api.get(`/patients/${patientId}`),
          api.get(`/patients/${patientId}/timeline`),
          api.get(`/prescriptions?patient_id=${patientId}`),
          api.get(`/lab-reports?patient_id=${patientId}`),
          api.get(`/billing/invoices?patient_id=${patientId}`)
        ]);
        setPatient(patRes.data);
        setTimeline(tlRes.data);
        setPrescriptions(rxRes.data);
        setLabReports(labRes.data);
        setInvoices(invRes.data);
      } catch (err) {
        toast.error('Failed to load patient data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [patientId]);

  const handleUpdateVitals = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/patients/${patientId}/vitals`, { bp, pulse, temp, spo2: '99%', weight: '64 kg' });
      toast.success('Vitals recorded');
      setShowVitalsModal(false);
      const res = await api.get(`/patients/${patientId}`);
      setPatient(res.data);
    } catch {
      toast.error('Failed to record vitals');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading patient record...
      </div>
    );
  }

  if (!patient) {
    return <div className="p-8 text-center text-zinc-400 text-sm">Patient not found.</div>;
  }

  const role = user?.role || 'doctor';

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      {/* Patient Header */}
      <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 font-semibold text-lg flex items-center justify-center flex-shrink-0">
              {patient.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{patient.name}</h1>
                <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-[11px] font-mono">{patient.uhid}</span>
                <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-[11px] font-medium">{patient.status}</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                {patient.reg_no} · {patient.age}Y · {patient.gender} · {patient.blood_group}
              </p>
              <div className="flex items-center gap-4 mt-2 text-[11px] text-zinc-400">
                <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {patient.phone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {patient.email}</span>
              </div>
              {patient.emergency_contact?.name && (
                <p className="text-[11px] text-zinc-400 mt-1">
                  Emergency: {patient.emergency_contact.name} ({patient.emergency_contact.relationship}) · {patient.emergency_contact.phone}
                </p>
              )}
            </div>
          </div>

          {/* Role Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {role === 'doctor' && (
              <>
                <button onClick={() => toast.info('Use Doctor dashboard to consult')} className="px-2.5 py-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] font-medium flex items-center gap-1.5">
                  <Stethoscope className="w-3 h-3" /> Consult
                </button>
                <button onClick={() => toast.info('Use Doctor dashboard to prescribe')} className="px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 text-[11px] font-medium flex items-center gap-1.5">
                  <FileText className="w-3 h-3" /> Prescribe
                </button>
              </>
            )}
            {role === 'nurse' && (
              <button onClick={() => setShowVitalsModal(true)} className="px-2.5 py-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] font-medium flex items-center gap-1.5">
                <Activity className="w-3 h-3" /> Record Vitals
              </button>
            )}
            {role === 'receptionist' && (
              <>
                <button onClick={() => toast.info('Use Reception dashboard to schedule')} className="px-2.5 py-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] font-medium flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> Schedule
                </button>
                <button onClick={() => toast.info('Use Reception dashboard for IPD')} className="px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 text-[11px] font-medium flex items-center gap-1.5">
                  <Bed className="w-3 h-3" /> IPD Admit
                </button>
              </>
            )}
          </div>
        </div>

        {/* Vitals Strip */}
        {patient.vitals && (
          <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              { label: 'BP', value: patient.vitals.bp },
              { label: 'Pulse', value: patient.vitals.pulse },
              { label: 'Temp', value: patient.vitals.temp },
              { label: 'SpO2', value: patient.vitals.spo2 },
              { label: 'Weight', value: patient.vitals.weight },
            ].map(v => (
              <div key={v.label} className="text-center">
                <p className="text-[10px] text-zinc-400">{v.label}</p>
                <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{v.value || '—'}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-5">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 mb-4">Medical Timeline</h2>
          {timeline.length === 0 ? (
            <p className="text-xs text-zinc-400">No records yet.</p>
          ) : (
            <div className="space-y-3">
              {timeline.map((event) => (
                <div key={event.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600 mt-1.5" />
                    <div className="w-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-zinc-900 dark:text-zinc-100">{event.title}</span>
                      <span className="text-[10px] text-zinc-400">{event.date?.slice(0, 10)}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      {event.type} ·{' '}
                      <span className="cursor-pointer hover:underline hover:text-zinc-600 dark:hover:text-zinc-300" onClick={() => navigate('/dashboard/doctor')}>
                        {event.doctor}
                      </span>
                    </p>
                    {event.details && <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{event.details}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Prescriptions */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-5">
            <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 mb-3">Prescriptions</h3>
            {prescriptions.length === 0 ? (
              <p className="text-[11px] text-zinc-400">None.</p>
            ) : (
              <div className="space-y-2">
                {prescriptions.map(rx => (
                  <div key={rx.id} className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">{rx.medications?.length} medications</span>
                      <a href={`${BACKEND_URL}/api/prescriptions/${rx.id}/pdf`} target="_blank" rel="noreferrer"
                        className="text-[10px] text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center gap-0.5">
                        <Download className="w-3 h-3" /> PDF
                      </a>
                    </div>
                    {rx.medications?.map((m, idx) => (
                      <p key={idx} className="text-[11px] text-zinc-500 dark:text-zinc-400">· {m.name} — {m.frequency}</p>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lab Reports */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-5">
            <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 mb-3">Lab Reports</h3>
            {labReports.length === 0 ? (
              <p className="text-[11px] text-zinc-400">None.</p>
            ) : (
              <div className="space-y-2">
                {labReports.map(lab => (
                  <div key={lab.id} className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-xs flex items-center justify-between">
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">{lab.test_name}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">{lab.status}</p>
                    </div>
                    <a href={`${BACKEND_URL}/api/lab-reports/${lab.id}/pdf`} target="_blank" rel="noreferrer"
                      className="text-[10px] text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center gap-0.5">
                      <Download className="w-3 h-3" /> PDF
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Invoices */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-5">
            <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 mb-3">Billing</h3>
            {invoices.length === 0 ? (
              <p className="text-[11px] text-zinc-400">None.</p>
            ) : (
              <div className="space-y-2">
                {invoices.map(inv => (
                  <div key={inv.id} className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-zinc-900 dark:text-zinc-100">{inv.invoice_number}</span>
                      <span className="text-[10px] text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">{inv.status}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">₹{inv.total?.toLocaleString()}</span>
                      <a href={`${BACKEND_URL}/api/billing/invoices/${inv.id}/pdf`} target="_blank" rel="noreferrer"
                        className="text-[10px] text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 flex items-center gap-0.5">
                        <Download className="w-3 h-3" /> PDF
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Vitals Modal */}
      {showVitalsModal && (
        <div className="fixed inset-0 bg-zinc-900/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleUpdateVitals} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-5 max-w-sm w-full space-y-4">
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Record Vitals</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">Blood Pressure</label>
                <input type="text" value={bp} onChange={(e) => setBp(e.target.value)} className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs" />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">Pulse</label>
                <input type="text" value={pulse} onChange={(e) => setPulse(e.target.value)} className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs" />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">Temperature</label>
                <input type="text" value={temp} onChange={(e) => setTemp(e.target.value)} className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs" />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowVitalsModal(false)} className="flex-1 py-2 border border-zinc-200 dark:border-zinc-700 text-xs font-medium rounded-md text-zinc-600 dark:text-zinc-300">Cancel</button>
              <button type="submit" className="flex-1 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium rounded-md">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
