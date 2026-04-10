import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Target, TrendingUp, Calendar, CheckCircle2, Clock, ArrowRight, Loader2, Globe, MapPin
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { bookingService, hallService, customerService, dashboardService } from '../utils/api';

const data = [
  { name: 'Jan', revenue: 400000 },
  { name: 'Feb', revenue: 300000 },
  { name: 'Mar', revenue: 900000 },
  { name: 'Apr', revenue: 1200000 },
  { name: 'May', revenue: 500000 },
  { name: 'Jun', revenue: 400000 },
];

const StatCard = ({ title, value, icon, color, trend }) => (
  <div className="premium-card p-6 flex items-start justify-between">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      {trend !== undefined && (
        <div className={`mt-2 flex items-center gap-1 text-[11px] font-bold ${trend > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
          <TrendingUp size={12} className={trend < 0 ? 'rotate-180' : ''} />
          <span>{Math.abs(trend)}% from last month</span>
        </div>
      )}
    </div>
    <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sRes, bRes, rRes] = await Promise.all([
          dashboardService.getStats(), 
          bookingService.getAll(),
          dashboardService.getRevenue()
        ]);
        setStats(sRes.data);
        setBookings(bRes.data);
        setRevenueData(rRes.data);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-emerald-700" size={32} /></div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800">Assalam-o-Alaikum, Admin</h2>
          <p className="text-slate-500 mt-1">Here is what's happening at EventAura today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/website" className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all shadow-sm">
            <Globe size={18} />
            <span>View Website</span>
          </Link>
          <Link to="/bookings" className="btn-primary flex items-center gap-2">
            <span>New Booking</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`Rs. ${Number(stats?.totalRevenue || 0).toLocaleString()}`}
          icon={<TrendingUp size={24} className="text-emerald-600" />} color="bg-emerald-50" trend={12.5} />
        <StatCard title="Total Halls" value={stats?.totalHalls || 0}
          icon={<Target size={24} className="text-blue-600" />} color="bg-blue-50" trend={0} />
        <StatCard title="Active Bookings" value={stats?.activeBookings || 0}
          icon={<Calendar size={24} className="text-emerald-700" />} color="bg-emerald-50" trend={8.2} />
        <StatCard title="Total Customers" value={stats?.totalCustomers || 0}
          icon={<Users size={24} className="text-amber-600" />} color="bg-amber-50" trend={5.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 premium-card p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-slate-800">Revenue Analytics</h3>
              <p className="text-xs text-slate-400">Monthly revenue breakdown</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#064e3b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#064e3b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="revenue" stroke="#064e3b" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="premium-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Upcoming Events</h3>
            <Link to="/bookings" className="text-emerald-700 text-xs font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-5 flex-1">
            {bookings.slice(0, 4).map((b) => (
              <div key={b.id} className="flex items-center gap-4 group cursor-pointer">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                  {b.status === 'confirmed' ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-slate-800 truncate">{b.customer?.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{b.event_type} • {b.event_date}</p>
                </div>
                <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                  {b.status}
                </div>
              </div>
            ))}
            {bookings.length === 0 && <p className="text-center text-sm text-slate-400 py-8">No bookings yet.</p>}
          </div>
          <Link to="/bookings" className="w-full mt-6 py-3 bg-slate-50 text-slate-500 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors text-center block">
            Monthly Schedule
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
