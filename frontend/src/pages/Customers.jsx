import React, { useState, useEffect } from 'react';
import {
  Users, Phone, CreditCard, History, MoreVertical, Search, Plus, Trash2, Edit3, Loader2, Star, MessageCircle, ShieldCheck, Mail
} from 'lucide-react';
import Modal from '../components/Modal';
import { customerService } from '../utils/api';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', cnic: '', email: '', is_vip: false });

  const fetchCustomers = async () => {
    try {
      const res = await customerService.getAll();
      setCustomers(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchCustomers(); }, []);

  const openAdd = () => {
    setEditingCustomer(null);
    setForm({ name: '', phone: '', cnic: '', email: '', is_vip: false });
    setShowModal(true);
  };

  const openEdit = (c) => {
    setEditingCustomer(c);
    setForm({ 
      name: c.name, 
      phone: c.phone, 
      cnic: c.cnic || '', 
      email: c.email || '', 
      is_vip: Boolean(c.is_vip) 
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCustomer) {
        await customerService.update(editingCustomer.id, form);
      } else {
        await customerService.create(form);
      }
      setShowModal(false);
      fetchCustomers();
    } catch (e) { console.error(e); }
  };

  const handleDelete = async () => {
    try {
      await customerService.delete(deleteId);
      setDeleteId(null);
      fetchCustomers();
    } catch (e) { console.error(e); }
  };

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    (c.cnic && c.cnic.includes(search))
  );

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="animate-spin text-emerald-700" size={32} />
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800">Customer Registry</h2>
          <p className="text-slate-500 mt-1">Manage official client logs, VIP privileges, and communication.</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 group">
          <Plus size={18} className="transition-transform group-hover:rotate-90" />
          <span>Onboard New Client</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="premium-card p-6 border-l-4 border-emerald-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Directory</p>
              <h4 className="text-3xl font-black text-slate-800">{customers.length}</h4>
          </div>
          <div className="premium-card p-6 border-l-4 border-amber-500">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">VIP Members</p>
              <h4 className="text-3xl font-black text-amber-600">{customers.filter(c => c.is_vip).length}</h4>
          </div>
          <div className="premium-card p-6 border-l-4 border-slate-300">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Inquiries Today</p>
              <h4 className="text-3xl font-black text-slate-600">--</h4>
          </div>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search directory..." className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-700/10 outline-none" />
          </div>
          <div className="flex gap-2">
              <button className="px-4 py-2 text-[10px] font-black uppercase text-slate-400 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all">Export XLS</button>
              <button className="px-4 py-2 text-[10px] font-black uppercase text-slate-400 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all">Print Log</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Client Identity / Bio</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Credentials</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-[1rem] flex items-center justify-center font-black text-sm shadow-sm ${customer.is_vip ? 'bg-amber-100 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                        {customer.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                            <p className="font-black text-sm text-slate-800">{customer.name}</p>
                            {customer.is_vip && <Star size={12} className="text-amber-500" fill="currentColor" />}
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1 mt-0.5"><Phone size={10} />{customer.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                            <CreditCard size={10} /> <span>{customer.cnic || 'CNIC Pending'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                            <Mail size={10} /> <span>{customer.email || 'Email Pending'}</span>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    {customer.is_vip ? (
                        <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[9px] font-black uppercase tracking-widest ring-1 ring-amber-100">VIP Client</span>
                    ) : (
                        <span className="px-3 py-1 bg-slate-50 text-slate-400 rounded-full text-[9px] font-black uppercase tracking-widest border border-slate-100">Standard</span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <a href={`https://wa.me/${customer.phone}`} target="_blank" rel="noreferrer" className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all shadow-sm border border-emerald-100" title="WhatsApp Message">
                        <MessageCircle size={16} />
                      </a>
                      <button onClick={() => openEdit(customer)} className="w-9 h-9 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center hover:bg-emerald-800 hover:text-white transition-all shadow-sm" title="Edit Profile">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => setDeleteId(customer.id)} className="w-9 h-9 bg-red-50 text-red-400 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Advanced Identity Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingCustomer ? 'Update Client Profile' : 'Identity Enrollment'} size="md">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Legal Identity *</label>
            <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-emerald-800/20 transition-all font-medium" placeholder="Full name as on CNIC" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobile Contact *</label>
              <input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-emerald-800/20 transition-all font-medium" placeholder="+923XXXXXXXXX" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">National Identity (CNIC)</label>
              <input value={form.cnic} onChange={e => setForm({...form, cnic: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-emerald-800/20 transition-all font-medium" placeholder="12345-1234567-1" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Electronic Mail</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-emerald-800/20 transition-all font-medium" placeholder="client@example.com" />
          </div>

          <div onClick={() => setForm({...form, is_vip: !form.is_vip})} className={`p-6 rounded-2.5xl border-2 cursor-pointer transition-all flex items-center justify-between ${form.is_vip ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-transparent opacity-60'}`}>
              <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${form.is_vip ? 'bg-amber-400 text-white shadow-lg' : 'bg-slate-200 text-slate-400'}`}>
                      <Star size={20} fill={form.is_vip ? "currentColor" : "none"} />
                  </div>
                  <div>
                      <h6 className={`font-black text-sm ${form.is_vip ? 'text-amber-700' : 'text-slate-500'}`}>VIP Privilege Status</h6>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Priority Booking & Special Discounts</p>
                  </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${form.is_vip ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-300'}`}>
                  {form.is_vip && <ShieldCheck size={14} />}
              </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all">Discard</button>
            <button type="submit" className="flex-1 bg-emerald-800 text-white rounded-2xl font-black text-sm hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/20 active:scale-95">{editingCustomer ? 'Update Profile' : 'Enroll Client'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Identity Revocation" size="sm">
        <p className="text-slate-600 mb-8 leading-relaxed font-medium">Are you sure you want to delete this customer? All historical booking logs and VIP status will be permanently removed from the directory.</p>
        <div className="flex gap-4">
          <button onClick={() => setDeleteId(null)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm">Cancel</button>
          <button onClick={handleDelete} className="flex-1 py-3.5 bg-red-500 text-white rounded-2xl font-black text-sm hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">Delete Profile</button>
        </div>
      </Modal>
    </div>
  );
};

export default Customers;
