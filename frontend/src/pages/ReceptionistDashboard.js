import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  Building2,
  UserPlus,
  Calendar,
  Bed,
  CheckCircle,
  Clock,
  User,
  Phone,
  CreditCard,
  Plus,
  QrCode,
  Loader2,
  MapPin
} from 'lucide-react';
import { toast } from 'sonner';

export const ReceptionistDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('register');
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [beds, setBeds] = useState([]);
  const [doctors, setDoctors] = useState([]);

  // New Patient Form State
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [address, setAddress] = useState('');
  const [eName, setEName] = useState('');
  const [eRel, setERel] = useState('');
  const [ePhone, setEPhone] = useState('');
  const [registering, setRegistering] = useState(false);

  // Appointment Form State
  const [selectedPatId, setSelectedPatId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [aptDate, setAptDate] = useState(new Date().toISOString().split('T')[0]);
  const [aptTime, setAptTime] = useState('10:00 AM');
  const [reason, setReason] = useState('');
  const [booking, setBooking] = useState(false);

  // Wristband modal state
  const [wristbandPatient, setWristbandPatient] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [patRes, aptRes, bedRes, userRes] = await Promise.all([
        api.get('/patients'),
        api.get('/appointments'),
        api.get('/beds'),
        api.get('/admin/users')
      ]);
      setPatients(patRes.data);
      setAppointments(aptRes.data);
      setBeds(bedRes.data);
      setDoctors(userRes.data.filter(u => u.role === 'doctor'));
      if (patRes.data.length > 0 && !selectedPatId) setSelectedPatId(patRes.data[0].id);
      if (userRes.data.length > 0) {
        const doc = userRes.data.find(u => u.role === 'doctor');
        if (doc && !doctorId) setDoctorId(doc.id);
      }
    } catch (err) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterPatient = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return toast.error('Name and Phone are required');
    setRegistering(true);
    try {
      const res = await api.post('/patients', {
        name, age: parseInt(age) || 0, gender, blood_group: bloodGroup,
        phone, email, national_id: nationalId, address,
        emergency_contact_name: eName, emergency_contact_relationship: eRel,
        emergency_contact_phone: ePhone
      });
      toast.success(`Patient Registered! UHID: ${res.data.uhid}`);
      setName(''); setAge(''); setPhone(''); setEmail(''); setNationalId(''); setAddress('');
      setEName(''); setERel(''); setEPhone('');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to register patient');
    } finally { setRegistering(false); }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    if (!selectedPatId || !doctorId) return toast.error('Select patient and doctor');
    if (!reason.trim()) return toast.error('Enter a consultation reason');
    setBooking(true);
    try {
      const res = await api.post('/appointments', {
        patient_id: selectedPatId, doctor_id: doctorId,
        date: aptDate, time: aptTime, reason
      });
      toast.success(`Appointment Confirmed! Token #${res.data.token_number} (WhatsApp Sent)`);
      setReason('');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to book appointment');
    } finally { setBooking(false); }
  };

  const handleDischarge = async (patientId) => {
    try {
      await api.post(`/patients/${patientId}/discharge`);
      toast.success('Patient formally discharged from IPD');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to discharge patient');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        <Loader2 className="w-6 h-6 animate-spin mr-3" /> Loading reception portal...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 ">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Receptionist & Admissions Portal</h1>
            <p className="text-xs text-zinc-400 font-medium">UHID Patient Registration, Scheduling, IPD Ward Bed Allocation & Discharge</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'register', label: 'Patient Registration (UHID)', icon: UserPlus },
          { id: 'schedule', label: 'Appointment Scheduling', icon: Calendar },
          { id: 'ipd', label: 'IPD/OPD Admissions & Bed Grid', icon: Bed },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-zinc-900 dark:border-zinc-100 text-zinc-900 dark:text-zinc-100'
                  : 'border-transparent text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Patient Registration */}
      {activeTab === 'register' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-zinc-400" />
              Register Patient with Unique UHID Number
            </h2>

            <form onSubmit={handleRegisterPatient} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Full Patient Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra"
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">National ID / Aadhaar Number</label>
                  <input
                    type="text"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Age (Years)</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-bold text-zinc-400"
                  >
                    <option value="O+">O+</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Mobile Phone Number *</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-mono font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patient@email.com"
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Residential Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full address with city and pincode"
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                />
              </div>

              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mb-2">Emergency Contact Details</p>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Contact Name"
                    value={eName}
                    onChange={(e) => setEName(e.target.value)}
                    className="p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Relationship"
                    value={eRel}
                    onChange={(e) => setERel(e.target.value)}
                    className="p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={ePhone}
                    onChange={(e) => setEPhone(e.target.value)}
                    className="p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={registering}
                className="w-full py-3 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 disabled:opacity-50 text-white font-bold text-xs rounded-md  flex items-center justify-center gap-2"
              >
                {registering ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                {registering ? 'Registering...' : 'Generate UHID & Register Patient'}
              </button>
            </form>
          </div>

          {/* Right Column: Registered Patients List & Wristband Tool */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Recently Registered Patients</h3>
            <div className="space-y-2">
              {patients.map(p => (
                <div key={p.id} className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <div>
                    <p
                      className="text-xs font-bold text-zinc-900 dark:text-zinc-100 cursor-pointer hover:underline"
                      onClick={() => navigate(`/dashboard/patient/${p.id}`)}
                    >
                      {p.name}
                    </p>
                    <p className="text-[10px] font-mono text-zinc-400 font-semibold">{p.uhid} • {p.phone}</p>
                  </div>
                  <button
                    onClick={() => setWristbandPatient(p)}
                    className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-lg text-[10px] font-bold flex items-center gap-1"
                  >
                    <QrCode className="w-3 h-3" /> Wristband
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Appointment Scheduling */}
      {activeTab === 'schedule' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-zinc-400" />
              Book New Doctor Consultation
            </h2>

            <form onSubmit={handleBookAppointment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Select Patient</label>
                <select
                  value={selectedPatId}
                  onChange={(e) => setSelectedPatId(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.uhid})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Attending Physician / Specialist</label>
                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.department})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Date</label>
                  <input
                    type="date"
                    value={aptDate}
                    onChange={(e) => setAptDate(e.target.value)}
                    className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Time Slot</label>
                  <input
                    type="text"
                    value={aptTime}
                    onChange={(e) => setAptTime(e.target.value)}
                    className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Consultation Reason / Chief Complaint</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                />
              </div>

              <button
                type="submit"
                disabled={booking}
                className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 disabled:opacity-50 text-white font-bold text-xs rounded-md  flex items-center justify-center gap-2"
              >
                {booking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Calendar className="w-4 h-4" />}
                {booking ? 'Booking...' : 'Confirm Booking & Dispatch WhatsApp Token'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Scheduled Appointments Queue</h2>
            <div className="space-y-2">
              {appointments.map(apt => (
                <div key={apt.id} className="p-3.5 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold text-xs flex items-center justify-center font-mono">
                      {apt.token_number}
                    </span>
                    <div>
                      <p
                        className="text-xs font-bold text-zinc-900 dark:text-zinc-100 cursor-pointer hover:underline"
                        onClick={() => navigate(`/dashboard/patient/${apt.patient_id}`)}
                      >
                        {apt.patient_name} <span className="text-zinc-400 font-normal">({apt.patient_uhid})</span>
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        <span className="cursor-pointer hover:underline" onClick={() => navigate('/dashboard/doctor')}>{apt.doctor_name}</span> • {apt.date} at {apt.time}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    apt.status === 'Completed' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: IPD Admissions & Bed Grid */}
      {activeTab === 'ipd' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Bed className="w-4 h-4 text-zinc-400" />
              Live Hospital Ward Bed Occupancy Grid
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {beds.map((b) => (
                <div
                  key={b.id}
                  className={`p-4 rounded-md border space-y-2 ${
                    b.status === 'Occupied'
                      ? 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'
                      : b.status === 'Maintenance'
                      ? 'bg-zinc-100 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700'
                      : 'bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs font-mono">{b.bed_number}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      b.status === 'Occupied' ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200' : b.status === 'Maintenance' ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200' : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">{b.ward}</p>
                  {b.rate_per_day && <p className="text-[10px] text-zinc-400">₹{b.rate_per_day}/day</p>}
                  {b.patient_name && (
                    <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
                      <span
                                              className="text-xs font-bold text-zinc-900 dark:text-zinc-100 cursor-pointer hover:underline"
                                              onClick={() => navigate(`/dashboard/patient/${b.patient_id}`)}
                                            >
                                              Patient: {b.patient_name}
                                            </span>
                      <button
                        onClick={() => handleDischarge(b.patient_id)}
                        className="text-[10px] font-bold text-zinc-400 hover:underline"
                      >
                        Discharge
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Patient Wristband Modal */}
      {wristbandPatient && (
        <div className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="text-center space-y-1">
              <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">H1MS Patient Identification Wristband</span>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{wristbandPatient.name}</h3>
              <p className="text-xs font-mono font-bold text-zinc-400">{wristbandPatient.uhid}</p>
            </div>

            <div className="p-4 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-center space-y-2">
              <QrCode className="w-24 h-24 mx-auto text-zinc-800 dark:text-zinc-100" />
              <p className="text-[10px] text-zinc-400 font-mono">Reg No: {wristbandPatient.reg_no}</p>
              <p className="text-xs font-bold text-zinc-400">Blood Group: {wristbandPatient.blood_group}</p>
            </div>

            <button
              onClick={() => setWristbandPatient(null)}
              className="w-full py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs rounded-md"
            >
              Close Print Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
