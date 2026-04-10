import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Filter, Search, 
  CheckCircle2, Clock, AlertCircle, Loader2, X, MessageCircle, DollarSign, Users, Layout, MapPin, Zap
} from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays } from 'date-fns';
import Modal from '../components/Modal';
import { bookingService, hallService, customerService } from '../utils/api';

const Bookings = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [bookings, setBookings] = useState([]);
  const [halls, setHalls] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  const [form, setForm] = useState({ 
    customer_id: '', hall_id: '', event_type: 'Barat', event_date: '', 
    guest_count: '', total_price: '', advance_paid: '20000',
    decoration_package: 'Silver', has_catering: false, has_lighting: false,
    theme_name: 'Barat', time_duration: 'Evening', discount_amount: '0'
  });

  const fetchData = async () => {
    try {
      const [bRes, hRes, cRes] = await Promise.all([bookingService.getAll(), hallService.getAll(), customerService.getAll()]);
      setBookings(bRes.data);
      setHalls(hRes.data);
      setCustomers(cRes.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  // Sync total price in form based on packages
  useEffect(() => {
    if (!form.hall_id) return;
    const hall = halls.find(h => h.id === Number(form.hall_id));
    if (!hall) return;

    let total = Number(hall.base_price);
    if (form.decoration_package === 'Silver') total += Number(hall.silver_decor_price || 50000);
    else if (form.decoration_package === 'Gold') total += Number(hall.gold_decor_price || 100000);
    else if (form.decoration_package === 'VIP') total += Number(hall.vip_decor_price || 200000);

    if (form.has_catering) total += (Number(form.guest_count) * Number(hall.catering_per_head || 1500));
    if (form.has_lighting) total += Number(hall.lighting_price || 20000);
    
    total -= Number(form.discount_amount);
    
    setForm(prev => ({ ...prev, total_price: total }));
  }, [form.hall_id, form.decoration_package, form.has_catering, form.has_lighting, form.guest_count, form.discount_amount, halls]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await bookingService.create(form);
      setShowModal(false);
      fetchData();
    } catch (e) {
      alert(e.response?.data?.message || 'Error creating booking');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await bookingService.updateStatus(id, status);
      fetchData();
    } catch (e) { console.error(e); }
  };

  const renderHeader = () => (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-emerald-800 border border-slate-100">
            <CalendarIcon size={24} />
        </div>
        <div>
            <h2 className="font-serif text-3xl font-bold text-slate-800">{format(currentMonth, 'MMMM yyyy')}</h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Event Schedule</p>
        </div>
        <div className="flex items-center bg-white rounded-xl border border-slate-100 p-1 shadow-sm ml-4">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400 hover:text-emerald-700">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400 hover:text-emerald-700">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 group">
        <Plus size={18} className="transition-transform group-hover:rotate-90" />
        <span>New Booking Inquiry</span>
      </button>
    </div>
  );

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    const rows = [];
    let days = [];
    let day = startDate;

    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
        <div key={d} className="text-center text-[10px] font-black uppercase tracking-widest text-slate-400 py-4">{d}</div>
    ));

    rows.push(<div className="grid grid-cols-7 border-b border-slate-100" key="labels">{dayLabels}</div>);

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const d = day;
        const dayStr = format(d, 'yyyy-MM-dd');
        const currentBookings = bookings.filter(b => b.event_date === dayStr);
        days.push(
          <div key={day.toString()}
            className={`min-h-[140px] p-4 transition-all cursor-pointer border-r border-b border-slate-100 ${!isSameMonth(day, monthStart) ? 'bg-slate-50/50 opacity-30 grayscale' : 'bg-white hover:bg-emerald-50/20'} ${isSameDay(day, selectedDate) ? 'bg-emerald-50 shadow-inner' : ''}`}
            onClick={() => setSelectedDate(d)}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-sm font-black ${isSameDay(day, new Date()) ? 'bg-emerald-700 text-white w-7 h-7 flex items-center justify-center rounded-xl shadow-lg shadow-emerald-900/20' : isSameDay(day, selectedDate) ? 'text-emerald-800' : 'text-slate-400'}`}>{format(day, 'd')}</span>
              {currentBookings.length > 0 && <div className="flex gap-1">{currentBookings.map((b,idx) => <div key={idx} className={`w-1.5 h-1.5 rounded-full ${b.status === 'confirmed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>)}</div>}
            </div>
            <div className="space-y-1.5 overflow-hidden">
              {currentBookings.slice(0, 2).map(b => (
                <div key={b.id} className={`px-2 py-1 rounded-lg text-[9px] font-black truncate shadow-sm ${b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {b.customer?.name}
                </div>
              ))}
              {currentBookings.length > 2 && <p className="text-[8px] font-bold text-slate-400 px-1">+{currentBookings.length - 2} more events</p>}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(<div className="grid grid-cols-7" key={day.toString()}>{days}</div>);
      days = [];
    }
    return <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">{rows}</div>;
  };

  const selectedDateStr = useMemo(() => {
    try {
      return format(selectedDate, 'yyyy-MM-dd');
    } catch (e) {
      return format(new Date(), 'yyyy-MM-dd');
    }
  }, [selectedDate]);

  const selectedBookings = useMemo(() => {
    return bookings.filter(b => b.event_date === selectedDateStr);
  }, [bookings, selectedDateStr]);

  const getDayStatusSummary = (status) => {
    const list = bookings.filter(b => b.status === status);
    return list.length;
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-emerald-700" size={32} /></div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {renderHeader()}
      
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-3">
              {renderCells()}
          </div>
          
          <div className="space-y-6">
              <div className="premium-card p-6 bg-emerald-900 text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10"><CalendarIcon size={64}/></div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-2">Schedule Log</p>
                  <h4 className="text-xl font-bold font-serif">{format(selectedDate, 'do MMMM')}</h4>
                  <div className="mt-8 space-y-4">
                      {selectedBookings.length === 0 ? (
                          <div className="py-8 text-center bg-white/5 rounded-2xl border border-white/5">
                              <CheckCircle2 size={32} className="mx-auto mb-2 opacity-20" />
                              <p className="text-xs font-bold text-emerald-100/40">No Bookings Found</p>
                          </div>
                      ) : (
                          selectedBookings.map(b => (
                              <div key={b.id} className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-4">
                                  <div className="flex justify-between items-start">
                                      <div>
                                          <p className="font-black text-sm">{b.customer?.name || 'Guest Client'}</p>
                                          <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">{b.event_type || 'Event'} • {b.time_duration || 'All Day'}</p>
                                      </div>
                                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${b.status==='confirmed' ? 'bg-emerald-400 text-emerald-950' : 'bg-amber-400 text-emerald-950'}`}>{b.status || 'pending'}</span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                      <div className="bg-black/20 p-2 rounded-lg text-center">
                                          <p className="text-[8px] text-emerald-500 uppercase font-black">Pkg</p>
                                          <p className="text-[10px] font-bold">{b.decoration_package}</p>
                                      </div>
                                      <div className="bg-black/20 p-2 rounded-lg text-center">
                                          <p className="text-[8px] text-emerald-500 uppercase font-black">Balance</p>
                                          <p className="text-[10px] font-bold">Rs. {Number(b.remaining_balance).toLocaleString()}</p>
                                      </div>
                                  </div>
                                  <div className="flex gap-2 pt-2">
                                      <a href={`https://wa.me/${b.customer?.phone}?text=Assalam-o-Alaikum ${b.customer?.name}, this is a reminder regarding your ${b.event_type} booking on ${b.event_date}. Remaining balance is Rs. ${b.remaining_balance}.`} target="_blank" rel="noreferrer" className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center justify-center gap-2 text-[10px] font-bold">
                                          <MessageCircle size={14} /> WhatsApp
                                      </a>
                                      {b.status === 'pending' && (
                                          <button onClick={() => updateStatus(b.id, 'confirmed')} className="flex-1 py-1.5 bg-white text-emerald-900 rounded-lg flex items-center justify-center gap-2 text-[10px] font-bold">
                                              Confirm
                                          </button>
                                      )}
                                  </div>
                              </div>
                          ))
                      )}
                  </div>
              </div>

              <div className="premium-card p-6 bg-amber-50 border-amber-100">
                  <h5 className="text-[10px] font-black text-amber-700 uppercase tracking-widest flex items-center gap-2 mb-4"><DollarSign size={14}/> Revenue Alerts</h5>
                  <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-500">Peak Month Volume</span>
                          <span className="font-black text-emerald-800">High</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-500">Waitlisted Events</span>
                          <span className="font-black text-amber-700">3</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* Add Advanced Booking Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Intelligence Booking Interface" size="xl">
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <h4 className="text-xs font-black text-emerald-800 uppercase tracking-[0.3em] border-b border-slate-100 pb-2">Client Credentials</h4>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Customer</label>
                            <select required value={form.customer_id} onChange={e => setForm({...form, customer_id: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none">
                                <option value="">Identify Client...</option>
                                {customers.map(c => <option key={c.id} value={c.id}>{c.name} {c.is_vip ? '(VIP)' : ''}</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Event Nature</label>
                                <select required value={form.event_type} onChange={e => setForm({...form, event_type: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none">
                                    <option value="Barat">Barat Ceremony</option>
                                    <option value="Walima">Walima Ceremony</option>
                                    <option value="Mehndi">Mehndi / Sangeet</option>
                                    <option value="Birthday Party">Birthday Bash</option>
                                    <option value="Business Party">Business Gala</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Date</label>
                                <input type="date" required value={form.event_date} onChange={e => setForm({...form, event_date: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Shift Slot</label>
                                <select value={form.time_duration} onChange={e => setForm({...form, time_duration: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none">
                                    <option value="Morning">Morning Shift</option>
                                    <option value="Evening">Evening Shift</option>
                                    <option value="Full Day">Full Day Access</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Guest Estimate</label>
                                <input type="number" required value={form.guest_count} onChange={e => setForm({...form, guest_count: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none" placeholder="500" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="text-xs font-black text-amber-600 uppercase tracking-[0.3em] border-b border-slate-100 pb-2">Logistics & Packages</h4>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Venue</label>
                            <select required value={form.hall_id} onChange={e => setForm({...form, hall_id: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none">
                                <option value="">Identify Venue...</option>
                                {halls.filter(h => h.status === 'active').map(h => <option key={h.id} value={h.id}>{h.name} ({h.city})</option>)}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Decor Pkg</label>
                                <select value={form.decoration_package} onChange={e => setForm({...form, decoration_package: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none">
                                    <option value="Silver">Silver Plan</option>
                                    <option value="Gold">Gold Plan</option>
                                    <option value="VIP">VIP Signature</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Visual Theme</label>
                                <select value={form.theme_name} onChange={e => setForm({...form, theme_name: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none">
                                    <option value="Barat">Royal Barat</option>
                                    <option value="Mehndi">Vibrant Mehndi</option>
                                    <option value="Walima">Pastel Walima</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-4 pt-4">
                            <div onClick={() => setForm({...form, has_catering: !form.has_catering})} className={`flex-1 p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${form.has_catering ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-100 bg-slate-50 text-slate-400'}`}>
                                <Users size={18} /> <span className="text-[10px] font-black uppercase">Catering</span>
                            </div>
                            <div onClick={() => setForm({...form, has_lighting: !form.has_lighting})} className={`flex-1 p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${form.has_lighting ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-100 bg-slate-50 text-slate-400'}`}>
                                <Zap size={18} /> <span className="text-[10px] font-black uppercase">FX Light</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-emerald-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
                <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-4 text-emerald-400">
                      <Layout size={24}/>
                      <h5 className="text-xl font-black font-serif">Financial Summary</h5>
                    </div>
                    <div className="grid grid-cols-2 gap-10">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1">Total Package Price</p>
                            <p className="text-4xl font-black">Rs. {Number(form.total_price || 0).toLocaleString()}</p>
                        </div>
                        <div className="space-y-2">
                             <div className="flex justify-between text-[10px] font-bold uppercase border-b border-white/10 pb-1">
                                <span className="text-emerald-500">Advance Paid</span>
                                <span>Rs. {Number(form.advance_paid).toLocaleString()}</span>
                             </div>
                             <div className="flex justify-between text-[10px] font-bold uppercase">
                                <span className="text-amber-500">Balance Log</span>
                                <span className="text-amber-400">Rs. {Math.max(0, Number(form.total_price) - Number(form.advance_paid)).toLocaleString()}</span>
                             </div>
                        </div>
                    </div>
                </div>
                <div className="w-full md:w-auto flex gap-4">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-8 py-5 bg-white/10 text-white rounded-2xl font-black text-sm hover:bg-white/20 transition-all border border-white/10">Discard</button>
                    <button type="submit" className="flex-[2] px-8 py-5 bg-amber-500 text-emerald-950 rounded-2xl font-black text-sm hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/20 active:scale-95">Lock Official Booking</button>
                </div>
            </div>
        </form>
      </Modal>
    </div>
  );
};

export default Bookings;
