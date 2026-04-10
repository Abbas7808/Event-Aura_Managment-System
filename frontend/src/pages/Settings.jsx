import React from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Lock, 
  CreditCard, 
  Globe, 
  HelpCircle,
  Save
} from 'lucide-react';

const SettingItem = ({ icon, title, desc, active }) => (
  <div className={`p-4 rounded-xl flex items-center justify-between border-2 transition-all cursor-pointer ${
    active ? 'border-primary bg-primary/5' : 'border-slate-50 hover:bg-slate-50'
  }`}>
    <div className="flex items-center gap-4">
      <div className={`p-2 rounded-lg ${active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
        {icon}
      </div>
      <div>
        <p className="font-bold text-sm text-slate-800">{title}</p>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{desc}</p>
      </div>
    </div>
    <div className={`w-2 h-2 rounded-full ${active ? 'bg-primary' : 'bg-transparent'}`}></div>
  </div>
);

const Settings = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-800">System Settings</h2>
          <p className="text-slate-500 mt-1">Configure your hall details, notification preferences, and branding.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-3">
          <SettingItem icon={<User size={18}/>} title="Hall Profile" desc="Ownership & Contact" active />
          <SettingItem icon={<Lock size={18}/>} title="Security" desc="Password & Access" />
          <SettingItem icon={<Bell size={18}/>} title="Notifications" desc="SMS & WhatsApp Alerts" />
          <SettingItem icon={<CreditCard size={18}/>} title="Billing" desc="Payment Methods" />
          <SettingItem icon={<Globe size={18}/>} title="Localization" desc="Currency & Timezone" />
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2 space-y-8">
          <div className="premium-card p-8">
            <h3 className="font-bold text-lg text-slate-800 mb-6 border-b border-slate-50 pb-4">General Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Company Name</label>
                <input type="text" defaultValue="Regal Wedding Halls" className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Primary Currency</label>
                <select className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 outline-none">
                  <option>PKR (Rs.)</option>
                  <option>USD ($)</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Office Address</label>
                <textarea defaultValue="Gulberg III, Main Boulevard, Lahore, Pakistan" className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 outline-none min-h-[100px]" />
              </div>
            </div>
          </div>

          <div className="premium-card p-8">
            <h3 className="font-bold text-lg text-slate-800 mb-6 border-b border-slate-50 pb-4">Booking & Financial Policies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Default Tax Rate (%)</label>
                <input type="number" defaultValue="17" className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Adv. Payment (%)</label>
                <input type="number" defaultValue="25" className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Cancellation Grace (Days)</label>
                <input type="number" defaultValue="7" className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Service Fee Tier</label>
                <select className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/10 outline-none">
                  <option>Standard (Flat)</option>
                  <option>Percentage based</option>
                </select>
              </div>
            </div>
          </div>

           <div className="premium-card p-8">
            <h3 className="font-bold text-lg text-slate-800 mb-6 border-b border-slate-50 pb-4">Social & Notifications</h3>
            <div className="space-y-4">
               {[
                 { label: 'Booking Confirmation SMS', desc: 'Send automated SMS to clients after booking', checked: true },
                 { label: 'Payment Reminder WhatsApp', desc: 'Notify clients about remaining balances via WhatsApp', checked: true },
                 { label: 'Email Daily Digest', desc: 'Receive a summary of daily bookings via email', checked: false },
                 { label: 'Auto-Generate PDF Receipt', desc: 'Instantly create invoice after payment', checked: true },
               ].map((pref, i) => (
                 <div key={i} className="flex items-center justify-between">
                   <div>
                     <p className="font-bold text-sm text-slate-800">{pref.label}</p>
                     <p className="text-xs text-slate-400">{pref.desc}</p>
                   </div>
                   <div className={`w-12 h-6 rounded-full p-1 transition-colors cursor-pointer ${pref.checked ? 'bg-primary' : 'bg-slate-200'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${pref.checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
