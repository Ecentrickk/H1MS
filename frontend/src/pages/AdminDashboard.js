import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  ShieldCheck,
  Users,
  Activity,
  FileCheck,
  Plus,
  Server,
  Lock,
  Cpu,
  Database,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [telemetry, setTelemetry] = useState(null);

  // New Staff User Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('doctor');
  const [department, setDepartment] = useState('General Medicine');
  const [phone, setPhone] = useState('+91 98765 00099');

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [userRes, logRes, telRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/audit-logs'),
        api.get('/admin/telemetry')
      ]);
      setUsers(userRes.data);
      setAuditLogs(logRes.data);
      setTelemetry(telRes.data);
    } catch (err) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return toast.error('Name and email are required');
    try {
      await api.post('/admin/users', { name, email, password, role, department, phone });
      toast.success(`Staff User '${name}' (${role}) Created!`);
      setName(''); setEmail('');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to create user');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        <Loader2 className="w-6 h-6 animate-spin mr-3" /> Loading admin portal...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 ">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md bg-zinc-900 dark:bg-zinc-800 text-white flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Admin & System Telemetry Portal</h1>
            <p className="text-xs text-zinc-400 font-medium">Role-based access control, compliance audit trail & real-time system metrics</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'users', label: 'User & RBAC Management', icon: Users },
          { id: 'audit', label: 'System Compliance Audit Logs', icon: FileCheck },
          { id: 'telemetry', label: 'System Telemetry & Health Checks', icon: Activity },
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

      {/* Tab 1: User & RBAC Management */}
      {activeTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Plus className="w-4 h-4 text-zinc-400" />
              Create Staff Account
            </h2>

            <form onSubmit={handleAddUser} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. Smita Kapoor"
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="smita@h1ms.hospital"
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Role / Access Level</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-bold capitalize"
                  >
                    <option value="doctor">Doctor</option>
                    <option value="receptionist">Receptionist</option>
                    <option value="accountant">Accountant</option>
                    <option value="pharmacist">Pharmacist</option>
                    <option value="nurse">Nurse</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Initial Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 text-white font-medium text-xs rounded-md"
              >
                Provision User Credentials
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Active System Users ({users.length})</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100 dark:bg-zinc-800 text-zinc-400 font-medium uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Staff Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 font-medium">
                      <td className="p-3 font-bold text-zinc-900 dark:text-zinc-100">{u.name}</td>
                      <td className="p-3 text-zinc-400 font-mono">{u.email}</td>
                      <td className="p-3 capitalize font-medium text-zinc-900 dark:text-zinc-100">{u.role}</td>
                      <td className="p-3 text-zinc-400">{u.department}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-medium">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Audit Logs */}
      {activeTab === 'audit' && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-zinc-400" />
            System Compliance & Action Audit Trail
          </h2>

          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[10px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 font-mono">{log.action}</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">{log.user_name} ({log.user_role})</span>
                  </div>
                  <p className="text-zinc-500 dark:text-zinc-400 mt-1">{log.details}</p>
                </div>
                <span className="text-[10px] text-zinc-400 font-mono">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: System Telemetry */}
      {activeTab === 'telemetry' && telemetry && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: 'Patients', value: telemetry.total_patients, color: 'text-zinc-900 dark:text-zinc-100' },
              { label: 'Appointments', value: telemetry.total_appointments, color: 'text-zinc-900 dark:text-zinc-100' },
              { label: 'Prescriptions', value: telemetry.total_prescriptions, color: 'text-zinc-900 dark:text-zinc-100' },
              { label: 'Invoices', value: telemetry.total_invoices, color: 'text-zinc-900 dark:text-zinc-100' },
              { label: 'Staff Users', value: telemetry.total_staff_users, color: 'text-zinc-900 dark:text-zinc-100' },
            ].map(m => (
              <div key={m.label} className="p-4 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center">
                <p className={`text-2xl font-semibold tabular-nums ${m.color}`}>{m.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-1">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-2">
              <Server className="w-6 h-6 text-zinc-400" />
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Database Health</h3>
              <p className="text-xs text-emerald-600 font-bold">{telemetry.database}</p>
              <p className="text-[11px] text-zinc-400">System Status: {telemetry.status}</p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-2">
              <Activity className="w-6 h-6 text-emerald-500" />
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">WhatsApp Notification Service</h3>
              <p className="text-xs text-emerald-600 font-bold">{telemetry.whatsapp_engine}</p>
              <p className="text-[11px] text-zinc-400">Uptime: {telemetry.uptime}</p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-2">
              <Cpu className="w-6 h-6 text-indigo-500" />
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">System Memory & Performance</h3>
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{telemetry.memory_usage}</p>
              <p className="text-[11px] text-zinc-400">API Engine: FastAPI + Motor (Async)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
