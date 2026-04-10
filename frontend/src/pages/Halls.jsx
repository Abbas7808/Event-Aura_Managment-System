import React, { useState, useEffect } from 'react';
import {
  Plus, MapPin, Users, Trash2, Edit3, Star, Phone, CheckCircle2, XCircle, Loader2, DollarSign, Package, Coffee, Zap, Layout
} from 'lucide-react';
import Modal from '../components/Modal';
import { hallService } from '../utils/api';
import { getHallImage } from '../utils/hallImages';

const Halls = () => {
  const [halls, setHalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingHall, setEditingHall] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ 
    name: '', location: '', capacity: '', base_price: '', status: 'active', 
    city: '', description: '', phone: '', latitude: '', longitude: '',
    silver_decor_price: '', gold_decor_price: '', vip_decor_price: '',
    catering_per_head: '', lighting_price: ''
  });

  const fetchHalls = async () => {
    try {
      const res = await hallService.getAll();
      setHalls(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchHalls(); }, []);

  const openAdd = () => {
    setEditingHall(null);
    setForm({ 
      name: '', location: '', capacity: '', base_price: '', status: 'active', 
      city: '', description: '', phone: '', latitude: '', longitude: '',
      silver_decor_price: '50000', gold_decor_price: '100000', vip_decor_price: '200000',
      catering_per_head: '1500', lighting_price: '20000'
    });
    setShowModal(true);
  };

  const openEdit = (hall) => {
    setEditingHall(hall);
    setForm({
      name: hall.name, location: hall.location, capacity: hall.capacity,
      base_price: hall.base_price, status: hall.status, city: hall.city || '',
      description: hall.description || '', phone: hall.phone || '',
      latitude: hall.latitude || '', longitude: hall.longitude || '',
      silver_decor_price: hall.silver_decor_price || '50000',
      gold_decor_price: hall.gold_decor_price || '100000',
      vip_decor_price: hall.vip_decor_price || '200000',
      catering_per_head: hall.catering_per_head || '1500',
      lighting_price: hall.lighting_price || '20000'
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingHall) {
        await hallService.update(editingHall.id, form);
      } else {
        await hallService.create(form);
      }
      setShowModal(false);
      fetchHalls();
    } catch (e) { console.error(e); }
  };

  const handleDelete = async () => {
    try {
      await hallService.delete(deleteId);
      setDeleteId(null);
      fetchHalls();
    } catch (e) { console.error(e); }
  };

  const statusColor = (status) => {
    if (status === 'active') return 'bg-emerald-50 text-emerald-600';
    if (status === 'maintenance') return 'bg-amber-50 text-amber-600';
    return 'bg-red-50 text-red-600';
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="animate-spin text-emerald-700" size={32} />
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800">Hall Management</h2>
          <p className="text-slate-500 mt-1">Manage event pricing, decorations, and catering packages.</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          <span>Add New Venue</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {halls.map(hall => (
          <div key={hall.id} className="premium-card overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
              <img src={getHallImage(hall.name)} alt={hall.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white z-10">
                <h3 className="font-serif text-xl font-bold drop-shadow-lg">{hall.name}</h3>
                <p className="text-white/80 text-xs mt-0.5">{hall.city || 'N/A'}</p>
              </div>
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm ${statusColor(hall.status)}`}>
                {hall.status}
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Base Price</p>
                  <p className="font-bold text-emerald-800 text-lg">Rs. {Number(hall.base_price || 0).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Catering/Head</p>
                  <p className="font-bold text-slate-700 text-lg">Rs. {Number(hall.catering_per_head || 1500).toLocaleString()}</p>
                </div>
              </div>
              
              <div className="space-y-3 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 flex items-center gap-2"><Plus size={12}/> Silver Decor</span>
                    <span className="font-bold">Rs. {Number(hall.silver_decor_price || 50000).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 flex items-center gap-2"><Plus size={12}/> Gold Decor</span>
                    <span className="font-bold">Rs. {Number(hall.gold_decor_price || 100000).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 flex items-center gap-2"><Plus size={12}/> VIP Decor</span>
                    <span className="font-bold text-emerald-700">Rs. {Number(hall.vip_decor_price || 200000).toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button onClick={() => openEdit(hall)} className="flex-1 py-2.5 bg-emerald-800 text-white hover:bg-emerald-700 transition-all rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/10">
                  <Edit3 size={14} /> Update Venue
                </button>
                <button onClick={() => setDeleteId(hall.id)} className="px-4 py-2.5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-xl border border-red-100">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingHall ? 'Manage Venue Pricing' : 'Onboard New Venue'} size="xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
                <h4 className="text-xs font-black text-emerald-800 uppercase tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2"><Layout size={14}/> General Info</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hall Name *</label>
                        <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" placeholder="e.g. Royal Marquee" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">City *</label>
                        <select required value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none">
                            <option value="">Select City</option>
                            <option value="Kohat">Kohat</option>
                            <option value="Peshawar">Peshawar</option>
                        </select>
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Address *</label>
                    <input required value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" placeholder="GT Road..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capacity *</label>
                        <input type="number" required value={form.capacity} onChange={e => setForm({...form, capacity: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Base Price *</label>
                        <input type="number" required value={form.base_price} onChange={e => setForm({...form, base_price: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-xs font-black text-amber-600 uppercase tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2"><DollarSign size={14}/> Package Builder Settings</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Silver Decor Price</label>
                        <input type="number" value={form.silver_decor_price} onChange={e => setForm({...form, silver_decor_price: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gold Decor Price</label>
                        <input type="number" value={form.gold_decor_price} onChange={e => setForm({...form, gold_decor_price: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">VIP Decor Price</label>
                        <input type="number" value={form.vip_decor_price} onChange={e => setForm({...form, vip_decor_price: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lighting Add-on</label>
                        <input type="number" value={form.lighting_price} onChange={e => setForm({...form, lighting_price: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Catering Price (Per Head)</label>
                    <input type="number" value={form.catering_per_head} onChange={e => setForm({...form, catering_per_head: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm outline-none" />
                </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-slate-50">
            <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-colors">Discard</button>
            <button type="submit" className="flex-1 bg-emerald-800 text-white rounded-2xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/20">{editingHall ? 'Update Venue Package' : 'Integrate Venue'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Venue" size="sm">
        <p className="text-slate-600 mb-8 leading-relaxed">Are you sure you want to delete this venue? All associated packages, bookings, and financial logs will be permanently erased.</p>
        <div className="flex gap-4">
          <button onClick={() => setDeleteId(null)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all">Go Back</button>
          <button onClick={handleDelete} className="flex-1 py-3.5 bg-red-500 text-white rounded-2xl font-bold text-sm hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">Delete Forever</button>
        </div>
      </Modal>
    </div>
  );
};

export default Halls;
