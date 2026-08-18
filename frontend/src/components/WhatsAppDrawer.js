import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { X, MessageSquare, CheckCheck, Send, RefreshCw, Smartphone, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export const WhatsAppDrawer = ({ isOpen, onClose }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [testPatient, setTestPatient] = useState('Ananya Deshmukh');
  const [testEvent, setTestEvent] = useState('24h_reminder');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/notifications/whatsapp-logs');
      setLogs(res.data);
    } catch (err) {
      console.error("Failed to fetch WhatsApp logs", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLogs();
    }
  }, [isOpen]);

  const handleSendTest = async () => {
    try {
      const res = await api.post(`/notifications/trigger-test?event_type=${testEvent}&patient_name=${encodeURIComponent(testPatient)}`);
      toast.success(`WhatsApp Notification Triggered! (${res.data.event_trigger})`);
      fetchLogs();
    } catch (err) {
      toast.error("Failed to dispatch WhatsApp notification");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-zinc-900/50 backdrop-blur-sm flex justify-end transition-opacity">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 h-full  flex flex-col border-l border-zinc-200 dark:border-zinc-800">
        
        {/* Drawer Header */}
        <div className="p-4 bg-zinc-900 dark:bg-zinc-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/20">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base leading-tight">WhatsApp Notification Engine</h2>
              <p className="text-xs text-zinc-300 font-medium">Automated Observer & Trigger Logs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Test Trigger Control Panel */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-100 dark:border-zinc-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-900 dark:text-zinc-100">
            <span className="flex items-center gap-1.5"><Send className="w-3.5 h-3.5" /> Dispatch Test Event</span>
            <button onClick={fetchLogs} className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={testPatient}
              onChange={(e) => setTestPatient(e.target.value)}
              placeholder="Patient Name"
              className="px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-medium focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600"
            />
            <select
              value={testEvent}
              onChange={(e) => setTestEvent(e.target.value)}
              className="px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-medium focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:focus:ring-zinc-600"
            >
              <option value="24h_reminder">24-Hour Reminder</option>
              <option value="lab_ready">Lab Report Ready</option>
            </select>
          </div>
          <button
            onClick={handleSendTest}
            className="w-full py-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-medium text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Smartphone className="w-3.5 h-3.5" /> Send Instant WhatsApp Message
          </button>
        </div>

        {/* WhatsApp Activity Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
            Live Dispatched Stream ({logs.length})
          </div>

          {logs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-[10px]">
                  {log.event_trigger}
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="flex items-center justify-between text-zinc-700 dark:text-zinc-200 font-medium">
                <span>To: <strong className="text-zinc-900 dark:text-zinc-100">{log.recipient_name}</strong></span>
                <span className="text-[11px] font-mono text-zinc-400">{log.phone}</span>
              </div>

              {/* Chat Bubble representation */}
              <div className="p-2.5 rounded-md bg-zinc-100/60 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-700/30 text-zinc-800 dark:text-zinc-300 text-[11px] leading-relaxed relative">
                {log.message}
                <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-zinc-400 font-medium">
                  <CheckCheck className="w-3 h-3" /> {log.status}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-400 text-center bg-zinc-50 dark:bg-zinc-900/50">
          Powered by H1MS Notification Engine (`notification.observers.ts`)
        </div>

      </div>
    </div>
  );
};
