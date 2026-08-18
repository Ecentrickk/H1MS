import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  Pill,
  Package,
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Search,
  Box,
  Layers,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';

export const PharmacistDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dispense');
  const [loading, setLoading] = useState(true);
  const [prescriptions, setPrescriptions] = useState([]);
  const [inventory, setInventory] = useState([]);

  // New Inventory Item State
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Medication');
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('Tablets');
  const [reorder, setReorder] = useState('');
  const [price, setPrice] = useState('');
  const [batch, setBatch] = useState('');
  const [expiry, setExpiry] = useState('');
  const [addingStock, setAddingStock] = useState(false);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [rxRes, invRes] = await Promise.all([
        api.get('/prescriptions'),
        api.get('/pharmacy/inventory')
      ]);
      setPrescriptions(rxRes.data);
      setInventory(invRes.data);
    } catch (err) {
      toast.error('Failed to load pharmacy data');
    } finally {
      setLoading(false);
    }
  };

  const handleDispense = async (rxId) => {
    try {
      await api.post(`/pharmacy/dispense/${rxId}`);
      toast.success('e-Prescription Dispensed & Inventory Stock Updated!');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to dispense prescription');
    }
  };

  const handleAddStock = async (e) => {
    e.preventDefault();
    if (!itemName.trim()) return toast.error('Enter an item name');
    setAddingStock(true);
    try {
      await api.post('/pharmacy/inventory', {
        name: itemName, category,
        quantity: parseInt(qty) || 0, unit,
        reorder_level: parseInt(reorder) || 0,
        price: parseFloat(price) || 0,
        batch, expiry_date: expiry
      });
      toast.success(`Stock item '${itemName}' added successfully!`);
      setItemName(''); setQty(''); setReorder(''); setPrice(''); setBatch(''); setExpiry('');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to add inventory stock');
    } finally { setAddingStock(false); }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        <Loader2 className="w-6 h-6 animate-spin mr-3" /> Loading pharmacy portal...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 ">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center">
            <Pill className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Pharmacist & Central Supply Portal</h1>
            <p className="text-xs text-zinc-400 font-medium">Electronic prescription fulfillment queue, inventory control & stock reorder warnings</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'dispense', label: 'Incoming Prescription Dispensing Queue', icon: Pill },
          { id: 'inventory', label: 'Central Inventory Control & Batches', icon: Package },
          { id: 'add', label: 'Stock-In / Add Supplies', icon: Plus },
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

      {/* Tab 1: Incoming Prescriptions Queue */}
      {activeTab === 'dispense' && (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Doctor e-Prescriptions Awaiting Dispensing</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prescriptions.map((rx) => (
              <div key={rx.id} className="bg-white dark:bg-zinc-900 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-3 ">
                <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                  <div>
                    <span className="text-[10px] font-bold font-mono text-zinc-400">{rx.id}</span>
                    <h3
                      className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 cursor-pointer hover:underline"
                      onClick={() => navigate(`/dashboard/patient/${rx.patient_id}`)}
                    >
                      {rx.patient_name}
                    </h3>
                    <p className="text-[11px] text-zinc-400">UHID: {rx.patient_uhid}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    rx.status === 'Dispensed' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                  }`}>
                    {rx.status}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-zinc-400 uppercase">Prescribed Items</p>
                  {rx.medications?.map((m, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-xs flex items-center justify-between">
                      <div>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">{m.name}</span>
                        <p className="text-[10px] text-zinc-400">{m.dosage} • {m.frequency} ({m.duration})</p>
                      </div>
                      <span className="text-[10px] text-zinc-400 font-semibold">{m.instructions}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-zinc-400">Doctor: {rx.doctor_name}</span>
                  {rx.status !== 'Dispensed' ? (
                    <button
                      onClick={() => handleDispense(rx.id)}
                      className="px-3 py-1.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-bold text-xs rounded-md  flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Fulfill & Dispense
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-zinc-400 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Dispensed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Central Inventory Control */}
      {activeTab === 'inventory' && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Hospital Central Inventory (Medications, Surgicals, PPE, Consumables)</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-100 dark:bg-zinc-800 text-zinc-400 font-bold uppercase text-[10px]">
                <tr>
                  <th className="p-3">Item Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Batch No</th>
                  <th className="p-3">In-Stock Qty</th>
                  <th className="p-3">Unit Price</th>
                  <th className="p-3">Expiry Date</th>
                  <th className="p-3">Stock Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 font-medium">
                    <td className="p-3 font-bold text-zinc-900 dark:text-zinc-100">{item.name}</td>
                    <td className="p-3 text-zinc-400">{item.category}</td>
                    <td className="p-3 font-mono text-zinc-400">{item.batch}</td>
                    <td className="p-3 font-bold text-zinc-400 tabular-nums">{item.quantity} {item.unit}</td>
                    <td className="p-3 tabular-nums font-semibold">₹{item.price?.toFixed(2)}</td>
                    <td className="p-3 font-mono text-zinc-400">{item.expiry_date}</td>
                    <td className="p-3">
                      {item.quantity <= item.reorder_level ? (
                        <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 text-[10px] font-bold flex items-center gap-1 w-fit">
                          <AlertTriangle className="w-3 h-3" /> Low Stock
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-bold w-fit">
                          Adequate
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Stock-In / Add Supplies */}
      {activeTab === 'add' && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4 max-w-xl">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Plus className="w-4 h-4 text-zinc-400" />
            Stock-In New Inventory Item
          </h2>

          <form onSubmit={handleAddStock} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Item Name</label>
              <input
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="e.g. Paracetamol 500mg"
                className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-semibold"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-semibold"
                >
                  <option value="Medication">Medication</option>
                  <option value="Surgical Supply">Surgical Supply</option>
                  <option value="PPE">PPE</option>
                  <option value="Consumables">Consumables</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Batch Number</label>
                <input
                  type="text"
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border rounded-md text-xs font-mono font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Quantity</label>
                <input
                  type="number"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  placeholder="e.g. 200"
                  className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Unit</label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Unit Price (₹)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 15.00"
                  className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-mono font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Reorder Level</label>
                <input
                  type="number"
                  value={reorder}
                  onChange={(e) => setReorder(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Expiry Date</label>
                <input
                  type="date"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full p-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md text-xs font-semibold"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={addingStock}
              className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 text-white dark:text-zinc-900 font-medium text-xs rounded-md flex items-center justify-center gap-2"
            >
              {addingStock ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {addingStock ? 'Adding...' : 'Add Item to Pharmacy Inventory'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
