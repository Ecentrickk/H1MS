import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  Receipt,
  CreditCard,
  DollarSign,
  TrendingUp,
  Download,
  CheckCircle,
  Plus,
  FileText,
  Percent,
  Trash2,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';

export const AccountantDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState([]);
  const [patients, setPatients] = useState([]);
  const [tariffs, setTariffs] = useState([]);

  // Invoice Creator State
  const [selectedPatId, setSelectedPatId] = useState('');
  const [invoiceItems, setInvoiceItems] = useState([
    { description: '', qty: 1, rate: 0, amount: 0 }
  ]);
  const [discount, setDiscount] = useState(0);
  const [creating, setCreating] = useState(false);

  // Payment Processing Modal State
  const [selectedInv, setSelectedInv] = useState(null);
  const [payMode, setPayMode] = useState('UPI / GPay');

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [invRes, patRes, tarRes] = await Promise.all([
        api.get('/billing/invoices'),
        api.get('/patients'),
        api.get('/billing/tariffs')
      ]);
      setInvoices(invRes.data);
      setPatients(patRes.data);
      setTariffs(tarRes.data);
      if (patRes.data.length > 0 && !selectedPatId) setSelectedPatId(patRes.data[0].id);
    } catch (err) {
      toast.error('Failed to load billing data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = () => {
    setInvoiceItems([...invoiceItems, { description: '', qty: 1, rate: 0, amount: 0 }]);
  };

  const handleRemoveItem = (idx) => {
    setInvoiceItems(prev => prev.filter((_, i) => i !== idx));
  };

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    const validItems = invoiceItems.filter(i => i.description.trim() && i.rate > 0);
    if (validItems.length === 0) return toast.error('Add at least one bill item with description and rate');
    setCreating(true);
    try {
      const res = await api.post('/billing/invoices', {
        patient_id: selectedPatId,
        items: validItems,
        discount: parseFloat(discount) || 0,
        payment_mode: 'Pending'
      });
      toast.success(`Invoice ${res.data.invoice_number} Generated! (₹${res.data.total?.toLocaleString()})`);
      setInvoiceItems([{ description: '', qty: 1, rate: 0, amount: 0 }]);
      setDiscount(0);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to generate invoice');
    } finally { setCreating(false); }
  };

  const handleProcessPayment = async () => {
    if (!selectedInv) return;
    try {
      await api.post(`/billing/invoices/${selectedInv.id}/pay`, {
        amount: selectedInv.total,
        payment_mode: payMode
      });
      toast.success(`Payment of ₹${selectedInv.total?.toLocaleString()} Processed! Receipt WhatsApp sent.`);
      setSelectedInv(null);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to process payment');
    }
  };

  const subtotal = invoiceItems.reduce((acc, item) => acc + (item.rate * item.qty), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax - (parseFloat(discount) || 0);

  // Dynamic metrics from actual data
  const totalBilled = invoices.reduce((acc, inv) => acc + (inv.total || 0), 0);
  const totalCollected = invoices.filter(i => i.status === 'Paid').reduce((acc, inv) => acc + (inv.total || 0), 0);
  const totalPending = totalBilled - totalCollected;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        <Loader2 className="w-6 h-6 animate-spin mr-3" /> Loading billing portal...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 ">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center">
            <Receipt className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Accountant Billing & Invoicing Portal</h1>
            <p className="text-xs text-zinc-400 font-medium">Itemized billing, tariff management, payment status tracking & PDF receipts</p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Total Billed</span>
          <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">₹{totalBilled.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="p-4 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Collected Revenue</span>
          <p className="text-lg font-semibold text-zinc-400 tabular-nums">₹{totalCollected.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="p-4 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Pending Outstandings</span>
          <p className="text-lg font-semibold text-zinc-400 tabular-nums">₹{totalPending.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="p-4 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Active Tariffs</span>
          <p className="text-lg font-semibold text-zinc-400 tabular-nums">{tariffs.length} Services</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Generate Itemized Bill */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Plus className="w-4 h-4 text-zinc-400" />
            Generate New Itemized Bill
          </h2>

          <form onSubmit={handleCreateInvoice} className="space-y-4">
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

            {/* Line items */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">Bill Items & Services</label>
              {invoiceItems.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => {
                        const copy = [...invoiceItems];
                        copy[idx].description = e.target.value;
                        setInvoiceItems(copy);
                      }}
                      placeholder="Service / item description"
                      className="flex-1 p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs font-semibold"
                    />
                    {invoiceItems.length > 1 && (
                      <button type="button" onClick={() => handleRemoveItem(idx)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={item.rate || ''}
                      onChange={(e) => {
                        const copy = [...invoiceItems];
                        copy[idx].rate = parseFloat(e.target.value) || 0;
                        copy[idx].amount = copy[idx].rate * copy[idx].qty;
                        setInvoiceItems(copy);
                      }}
                      placeholder="Rate (₹)"
                      className="p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs font-mono"
                    />
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) => {
                        const copy = [...invoiceItems];
                        copy[idx].qty = parseInt(e.target.value) || 1;
                        copy[idx].amount = copy[idx].rate * copy[idx].qty;
                        setInvoiceItems(copy);
                      }}
                      placeholder="Qty"
                      className="p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs font-mono"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddItem}
                className="w-full py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 font-semibold text-xs flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Bill Line Item
              </button>
            </div>

            {/* Discount + Calculations Summary */}
            <div className="p-3 rounded-md bg-zinc-50 dark:bg-zinc-800 space-y-2 text-xs tabular-nums">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400 font-semibold">Discount (₹):</span>
                <input
                  type="number"
                  value={discount || ''}
                  onChange={(e) => setDiscount(e.target.value)}
                  placeholder="0"
                  className="w-24 p-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs font-mono text-right"
                />
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Tax (5% GST):</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-zinc-900 dark:text-zinc-100 font-semibold text-sm pt-1 border-t border-zinc-200 dark:border-zinc-700">
                <span>Total Amount:</span>
                <span className="text-zinc-400">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 disabled:opacity-50 text-white font-bold text-xs rounded-md  flex items-center justify-center gap-2"
            >
              {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Receipt className="w-4 h-4" />}
              {creating ? 'Generating...' : 'Generate Bill Invoice'}
            </button>
          </form>
        </div>

        {/* Right Column: Invoices Stream & Payment Processor */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Hospital Invoices & Payment Status</h2>

          <div className="space-y-3">
            {invoices.map(inv => (
              <div key={inv.id} className="p-4 rounded-md bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs font-mono text-zinc-400">{inv.invoice_number}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      inv.status === 'Paid' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                  <p
                    className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-1 cursor-pointer hover:underline"
                    onClick={() => navigate(`/dashboard/patient/${inv.patient_id}`)}
                  >
                    {inv.patient_name} <span className="text-zinc-400 font-normal">({inv.patient_uhid})</span>
                  </p>
                  <p className="text-[11px] text-zinc-400 font-mono">Date: {inv.date?.slice(0, 10)} • Payment Mode: {inv.payment_mode}</p>
                </div>

                <div className="text-right space-y-1">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">₹{inv.total?.toLocaleString()}</p>
                  <div className="flex items-center gap-2">
                    {inv.status !== 'Paid' && (
                      <button
                        onClick={() => setSelectedInv(inv)}
                        className="px-2.5 py-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-xs font-bold "
                      >
                        Process Payment
                      </button>
                    )}
                    <a
                      href={`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000'}/api/billing/invoices/${inv.id}/pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-md text-xs font-medium flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" /> PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process Payment Modal */}
      {selectedInv && (
        <div className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Process Receipt for {selectedInv.invoice_number}</h3>
            <p className="text-xs text-zinc-400">Amount Due: <strong className="text-zinc-400 font-mono">₹{selectedInv.total?.toLocaleString()}</strong></p>

            <div>
              <label className="block text-xs font-semibold mb-1">Select Payment Mode</label>
              <select
                value={payMode}
                onChange={(e) => setPayMode(e.target.value)}
                className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-semibold"
              >
                <option value="UPI / GPay">UPI / GPay / PhonePe</option>
                <option value="Credit / Debit Card">Credit / Debit Card</option>
                <option value="Cash">Cash</option>
                <option value="Insurance Desk">Insurance Desk (Third Party)</option>
              </select>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setSelectedInv(null)}
                className="flex-1 py-2 bg-zinc-100 dark:bg-zinc-800 text-xs font-bold rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={handleProcessPayment}
                className="flex-1 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-bold rounded-md "
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
