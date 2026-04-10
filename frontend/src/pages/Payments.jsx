import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import {
  CreditCard, Download, ExternalLink, Search, Filter, ArrowUpRight, ArrowDownLeft, 
  CheckCircle2, Clock, Plus, Loader2, AlertTriangle, Banknote, Wallet, Calendar
} from 'lucide-react';
import Modal from '../components/Modal';
import { paymentService, bookingService } from '../utils/api';

const Payments = () => {
  const [transactions, setTransactions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ totalRevenue: 0, transactionsCount: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ booking_id: '', amount: '', payment_method: 'Cash', type: 'advance' });

  const fetchData = async () => {
    try {
      const [tRes, sRes, bRes] = await Promise.all([
        paymentService.getTransactions(),
        paymentService.getStats(),
        bookingService.getAll()
      ]);
      setTransactions(tRes.data);
      setStats(sRes.data);
      setBookings(bRes.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await paymentService.recordPayment(form);
      setShowModal(false);
      setForm({ booking_id: '', amount: '', payment_method: 'Cash', type: 'advance' });
      fetchData();
    } catch (e) { console.error(e); }
  };

  const pendingPayments = bookings.filter(b => Number(b.remaining_balance) > 0 && b.status !== 'cancelled');
  const totalOutstanding = pendingPayments.reduce((acc, b) => acc + Number(b.remaining_balance), 0);

  if (loading) return <DashboardLayout><div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-emerald-700" size={32} /></div></DashboardLayout>;

  return (
    <DashboardLayout>
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800">Financial Ledger</h2>
          <p className="text-slate-500 mt-1">Real-time revenue tracking, balance collection, and payment alerts.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 group">
          <Plus size={18} className="transition-transform group-hover:rotate-180" />
          <span>Post Transaction</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="premium-card p-6 bg-emerald-900 text-white shadow-xl">
          <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">Net Collection</p>
          <h4 className="text-2xl font-black">Rs. {Number(stats.totalRevenue).toLocaleString()}</h4>
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-300">Total Cleared</span>
              <span className="text-[10px] font-bold text-emerald-300">100% Secure</span>
          </div>
        </div>
        <div className="premium-card p-6 border-l-4 border-amber-500">
          <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Outstanding Balance</p>
                <h4 className="text-2xl font-black text-slate-800">Rs. {totalOutstanding.toLocaleString()}</h4>
              </div>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><AlertTriangle size={18}/></div>
          </div>
          <p className="text-[10px] text-amber-600 font-bold mt-2">Action Required for {pendingPayments.length} Bookings</p>
        </div>
        <div className="premium-card p-6 border-l-4 border-blue-500">
          <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Transactions</p>
                <h4 className="text-2xl font-black text-slate-800">{stats.transactionsCount}</h4>
              </div>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><ExternalLink size={18}/></div>
          </div>
          <p className="text-[10px] text-slate-400 font-bold mt-2">Verified Logs</p>
        </div>
        <div className="premium-card p-6 border-l-4 border-purple-500">
          <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Processing</p>
                <h4 className="text-2xl font-black text-slate-800">{transactions.filter(t => t.status === 'pending').length}</h4>
              </div>
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Clock size={18}/></div>
          </div>
          <p className="text-[10px] text-slate-400 font-bold mt-2">Verification Queue</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Transaction List */}
          <div className="lg:col-span-2 space-y-6">
              <div className="premium-card overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                  <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest">Transaction Audit Trail</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Txn ID, Booking..." className="pl-9 pr-4 py-2 bg-white border border-slate-100 rounded-xl text-xs outline-none w-48 shadow-sm focus:ring-1 focus:ring-emerald-700/20" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Transaction</th>
                        <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Flow</th>
                        <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Channel</th>
                        <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {transactions.map((txn) => (
                        <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center"><Wallet size={16}/></div>
                                <div>
                                    <p className="font-black text-xs text-slate-800">TXN-{String(txn.id).padStart(4, '0')}</p>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase">Booking #{txn.booking_id}</p>
                                </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <p className="font-black text-sm text-emerald-800">Rs. {Number(txn.amount).toLocaleString()}</p>
                            <p className="text-[9px] font-bold text-amber-500 uppercase">{txn.type}</p>
                          </td>
                          <td className="px-6 py-5">
                            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[9px] font-black uppercase tracking-widest">{txn.payment_method}</span>
                          </td>
                          <td className="px-6 py-5">
                              <p className="text-xs text-slate-500 font-medium">{new Date(txn.created_at).toLocaleDateString()}</p>
                              <p className="text-[9px] text-slate-300 font-medium">{new Date(txn.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
          </div>

          {/* Balance Collection Alerts */}
          <div className="space-y-6">
              <div className="premium-card p-6 bg-amber-50 border-amber-200">
                  <div className="flex items-center gap-2 mb-6 text-amber-700">
                      <AlertTriangle size={20} />
                      <h4 className="text-sm font-black uppercase tracking-widest">Collection Radar</h4>
                  </div>
                  <div className="space-y-4">
                      {pendingPayments.slice(0, 5).map(b => (
                          <div key={b.id} className="p-4 bg-white rounded-2xl border border-amber-200 shadow-sm relative overflow-hidden group">
                              <div className="flex justify-between items-start mb-2">
                                  <div>
                                      <p className="font-black text-sm text-slate-800">{b.customer?.name}</p>
                                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">
                                          <Calendar size={10}/> <span>{format(new Date(b.event_date), 'do MMM')} • {b.hall?.name}</span>
                                      </div>
                                  </div>
                                  <div className="text-right">
                                      <p className="text-[10px] font-black text-amber-600">DUE</p>
                                      <p className="font-black text-xs">Rs. {Number(b.remaining_balance).toLocaleString()}</p>
                                  </div>
                              </div>
                              <button className="w-full py-2 bg-amber-500 text-emerald-950 text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">Send Reminder</button>
                          </div>
                      ))}
                      {pendingPayments.length === 0 && <p className="text-xs text-center text-amber-800/40 py-10 font-bold">No outstanding balances found</p>}
                  </div>
              </div>
          </div>
      </div>
    </div>

    {/* Post Transaction Modal */}
    <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Financial Post Record" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Source Booking *</label>
          <select required value={form.booking_id} onChange={e => setForm({...form, booking_id: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-emerald-800/20 outline-none font-medium transition-all">
            <option value="">Identify Active Booking...</option>
            {bookings.map(b => <option key={b.id} value={b.id}>Log #{b.id} • {b.customer?.name} (Due: Rs.{Number(b.remaining_balance).toLocaleString()})</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction Amount *</label>
            <input type="number" required value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-emerald-800/20 outline-none font-medium transition-all" placeholder="Enter amount..." />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Channel *</label>
            <select required value={form.payment_method} onChange={e => setForm({...form, payment_method: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-emerald-800/20 outline-none font-medium transition-all">
              <option value="Cash">Physical Cash</option>
              <option value="Bank Transfer">Direct Bank Transfer</option>
              <option value="JazzCash">JazzCash Digital</option>
              <option value="Easypaisa">Easypaisa Digital</option>
              <option value="Credit Card">Master/Visa Card</option>
            </select>
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Flow Category *</label>
          <select required value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-emerald-800/20 outline-none font-medium transition-all">
            <option value="advance">Identity Advance Token</option>
            <option value="full">Full Settlement</option>
            <option value="remaining">Balance Collection</option>
          </select>
        </div>
        <div className="flex gap-4 pt-4">
          <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all">Discard</button>
          <button type="submit" className="flex-2 bg-emerald-800 text-white rounded-2xl font-black text-sm hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/20 active:scale-95">Verify & Post Ledger</button>
        </div>
      </form>
    </Modal>
    </DashboardLayout>
  );
};

export default Payments;
