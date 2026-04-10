import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  DollarSign,
  Download,
  Filter,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Mehndi', value: 45, color: '#d4af37' },
  { name: 'Barat', value: 30, color: '#064e3b' },
  { name: 'Walima', value: 25, color: '#065f46' },
];

const revenueData = [
  { month: 'Jan', revenue: 400000 },
  { month: 'Feb', revenue: 300000 },
  { month: 'Mar', revenue: 900000 },
  { month: 'Apr', revenue: 1200000 },
  { month: 'May', revenue: 500000 },
  { month: 'Jun', revenue: 400000 },
];

const Reports = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
       <div className="flex items-end justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800">Business Reports</h2>
          <p className="text-slate-500 mt-1">Deep dive into your revenue, event types, and booking trends.</p>
        </div>
        <div className="flex bg-white rounded-xl border border-slate-100 p-1 shadow-sm">
          <button className="px-4 py-2 text-xs font-bold text-primary bg-primary/5 rounded-lg">Last 30 Days</button>
          <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors">Last 6 Months</button>
          <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors">Year 2024</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Performance */}
        <div className="premium-card p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <DollarSign size={18} className="text-primary" />
              Revenue Performance
            </h3>
            <button className="p-2 border border-slate-100 rounded-lg text-slate-400 hover:text-primary transition-colors">
              <Download size={16} />
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="revenue" fill="#064e3b" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Event Distribution */}
        <div className="premium-card p-6">
           <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <PieChartIcon size={18} className="text-primary" />
              Event Distribution
            </h3>
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type Filter</span>
               <Filter size={14} className="text-slate-400" />
            </div>
          </div>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Peak Booking Day', value: 'Saturday', sub: '42% of total events', color: 'emerald' },
          { title: 'Most Popular Hall', value: 'Crystal Ballroom', sub: '12 events this month', color: 'primary' },
          { title: 'Average Guests', value: '450', sub: 'Per event average', color: 'gold' },
        ].map((item, i) => (
          <div key={i} className="premium-card p-6 border-l-4" style={{ borderLeftColor: item.color === 'gold' ? '#d4af37' : item.color === 'primary' ? '#064e3b' : '#10b981' }}>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.title}</p>
            <h4 className="text-xl font-bold text-slate-800 mt-2">{item.value}</h4>
            <p className="text-xs text-slate-400 mt-1">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
