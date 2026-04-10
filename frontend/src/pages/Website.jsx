import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, Users, Star, Phone, ArrowRight, Calendar, CreditCard,
  ChevronRight, Heart, Sparkles, Clock, CheckCircle2, Menu, X, Gift, Briefcase,
  Layout, Palette, Calculator, Camera, MessageCircle, ShieldCheck, Tag, Zap
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { hallService, bookingService, customerService } from '../utils/api';
import { getHallImage } from '../utils/hallImages';

// Fix leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const hallIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const Website = () => {
  const [halls, setHalls] = useState([]);
  const [selectedCity, setSelectedCity] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedHall, setSelectedHall] = useState(null);
  const [isBooking, setIsBooking] = useState(false);
  const [bookings, setBookings] = useState([]);

  // Package Builder State
  const [guestCount, setGuestCount] = useState(250);
  const [eventType, setEventType] = useState('Wedding');
  const [selectedPackage, setSelectedPackage] = useState('Silver');
  const [addons, setAddons] = useState({ catering: true, lighting: true, photography: false, airConditioning: false });
  const [menuTier, setMenuTier] = useState('Standard');
  const [selectedTheme, setSelectedTheme] = useState('Barat');
  const [eventDate, setEventDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Evening');

  // Customer State
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', cnic: '' });

  useEffect(() => {
    hallService.getAll().then(res => setHalls(res.data)).catch(console.error);
    bookingService.getAll().then(res => setBookings(res.data)).catch(console.error);
  }, []);

  const filteredHalls = selectedCity === 'all' ? halls : halls.filter(h => h.city === selectedCity);
  const mapCenter = useMemo(() => {
    switch(selectedCity) {
      case 'Islamabad': return [33.684, 73.047];
      case 'Lahore': return [31.520, 74.358];
      case 'Peshawar': return [34.012, 71.578];
      default: return [33.8, 71.51];
    }
  }, [selectedCity]);

  const mapZoom = selectedCity === 'all' ? 7 : 12;

  const themes = [
    { name: 'Mehndi', color: 'bg-amber-100', accent: 'text-amber-600', border: 'border-amber-200', desc: 'Vibrant yellows & traditional decor' },
    { name: 'Barat', color: 'bg-red-100', accent: 'text-red-600', border: 'border-red-200', desc: 'Royal reds & grand floral setups' },
    { name: 'Walima', color: 'bg-emerald-100', accent: 'text-emerald-600', border: 'border-emerald-200', desc: 'Elegant whites & pastel greens' }
  ];

  const packages = [
    { name: 'Silver', price: 50000, desc: 'Quality standard decoration' },
    { name: 'Gold', price: 100000, desc: 'Luxury floral arrangements' },
    { name: 'VIP', price: 200000, desc: 'Exotic themes & VIP service' }
  ];

  const calculatedCosts = useMemo(() => {
    if (!selectedHall) return { total: 0 };
    const base = Number(selectedHall.base_price);
    const pkg = packages.find(p => p.name === selectedPackage)?.price || 0;
    const catering = addons.catering ? (guestCount * 1500) : 0;
    const lighting = addons.lighting ? 20000 : 0;
    const total = base + pkg + catering + lighting;
    return { base, pkg, catering, lighting, total };
  }, [selectedHall, selectedPackage, guestCount, addons]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.phone || !eventDate) {
      alert("Please fill in basic details and date.");
      return;
    }

    try {
      // 1. Create or get customer (simplified for demo: always create)
      const custRes = await customerService.create({
        name: customerInfo.name,
        phone: customerInfo.phone,
        cnic: customerInfo.cnic,
        email: `${customerInfo.name.toLowerCase().replace(' ', '')}@example.com`
      });

      const customerId = custRes.data.id;

      // 2. Create booking
      const bookingData = {
        customer_id: customerId,
        hall_id: selectedHall.id,
        event_type: eventType,
        event_date: eventDate,
        guest_count: guestCount,
        advance_paid: 20000, // Hardcoded for demo
        decoration_package: selectedPackage,
        has_catering: addons.catering,
        has_lighting: addons.lighting,
        theme_name: selectedTheme,
        time_duration: timeDuration,
      };

      await bookingService.create(bookingData);
      alert("Booking Successful! Our team will contact you soon.");
      setIsBooking(false);
      setSelectedHall(null);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Booking Failed. Please check the date.");
    }
  };

  const getDayStatus = (dateStr) => {
    const booking = bookings.find(b => b.event_date === dateStr && b.status !== 'cancelled');
    if (booking) return 'booked';
    return 'available';
  };

  const currentMonthDays = useMemo(() => {
    const now = new Date();
    const days = [];
    for (let i = 1; i <= 31; i++) {
        const d = new Date(now.getFullYear(), now.getMonth(), i);
        if (d.getMonth() === now.getMonth()) days.push(d.toISOString().split('T')[0]);
    }
    return days;
  }, []);

  return (
    <div className="min-h-screen bg-white" style={{fontFamily: "'Inter', sans-serif"}}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-9 h-9 bg-emerald-800 rounded-xl flex items-center justify-center">
                <Sparkles size={18} className="text-amber-400" />
              </div>
              <div>
                <h1 className="font-bold text-emerald-900 text-lg leading-tight" style={{fontFamily: "'Playfair Display', serif"}}>EventAura</h1>
                <p className="text-[8px] uppercase tracking-[0.25em] font-bold text-amber-600 -mt-0.5">Hall Management</p>
              </div>
            </motion.div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              {['Halls', 'Calendar', 'Portfolio', 'Budget'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-emerald-800 transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-800 transition-all group-hover:w-full"></span>
                </a>
              ))}
              <Link to="/" className="bg-emerald-800 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/20 active:scale-95">
                Admin Panel
              </Link>
            </div>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="py-4 px-6 space-y-3">
                {['Halls', 'Calendar', 'Portfolio', 'Budget'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="block text-slate-600 font-medium" onClick={() => setMenuOpen(false)}>{item}</a>
                ))}
                <Link to="/" className="block bg-emerald-800 text-white text-center px-5 py-2 rounded-xl text-sm font-bold">Admin Panel</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 flex flex-col items-center bg-emerald-950 min-h-[90vh] md:min-h-screen">
        <div className="absolute inset-0">
          <img src="/images/halls/pearl_continental.png" className="w-full h-full object-cover opacity-20 mix-blend-overlay" alt="Hero Background" />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/90 via-emerald-950/60 to-emerald-950"></div>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto px-4 relative z-10 text-center py-20">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/10"
          >
            <Zap size={14} className="text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-widest text-amber-200">New: Seasonal Discounts Available</span>
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold text-white mb-8 leading-tight font-serif"
          >
            Plan Your Event <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">With Intelligence</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto mb-12 font-light"
          >
            Experience Pakistan's first fully digitalized hall management system. 
            Package building, real-time availability, and instant quotes at your fingertips.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a href="#halls" className="group bg-amber-500 hover:bg-amber-400 text-emerald-950 px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 shadow-2xl transition-all hover:-translate-y-1">
              <span>Book a Venue</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#budget" className="bg-white/5 backdrop-blur-md hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-bold text-lg border border-white/10 flex items-center gap-3 transition-all">
              <Calculator size={20} />
              <span>Budget Calculator</span>
            </a>
          </motion.div>
        </div>
        
        {/* Fixed Stats Layout to prevent overlap */}
        <div className="w-full h-px bg-white/10 mt-auto"></div>
        <div className="max-w-6xl mx-auto w-full py-12 px-4 hidden md:block">
            <div className="grid grid-cols-3 gap-12">
                <div className="flex flex-col items-center border-r border-white/10 last:border-0">
                    <span className="text-5xl font-black text-white mb-2">12+</span>
                    <span className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-[0.3em]">Verified Halls</span>
                </div>
                <div className="flex flex-col items-center border-r border-white/10 last:border-0">
                    <span className="text-5xl font-black text-white mb-2">24/7</span>
                    <span className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-[0.3em]">Smart Support</span>
                </div>
                <div className="flex flex-col items-center border-r border-white/10 last:border-0">
                    <span className="text-5xl font-black text-white mb-2">100%</span>
                    <span className="text-[10px] font-bold text-emerald-200/80 uppercase tracking-[0.3em]">User Ratings</span>
                </div>
            </div>
        </div>
      </section>

      {/* Package Builder / Budget Section */}
      <section id="budget" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-[0.4em] mb-4">Smart Planning</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-serif text-slate-800">Dynamic Budget Calculator</h3>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Get an instant estimate for your event by selecting your preferences. Our smart algorithm calculates costs based on current market rates in KP.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <div className="bg-slate-50 p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100/50">
                <div className="space-y-10">
                    <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">1. Event Type & Time</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid grid-cols-3 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200">
                                {['Birthday', 'Wedding', 'Business'].map(type => (
                                    <button key={type} onClick={() => setEventType(type)} className={`py-2 px-1 rounded-xl font-bold text-[10px] transition-all ${eventType === type ? 'bg-emerald-800 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
                                        {type}
                                    </button>
                                ))}
                            </div>
                            <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200">
                                {['Morning', 'Evening'].map(slot => (
                                    <button key={slot} onClick={() => setTimeSlot(slot)} className={`py-2 rounded-xl font-bold text-[10px] transition-all ${timeSlot === slot ? 'bg-amber-500 text-emerald-950 shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] block">2. Guest Count</label>
                            <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black">{guestCount} Guests</span>
                        </div>
                        <input type="range" min="100" max="2000" step="50" value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-800" />
                        <div className="flex justify-between text-[10px] font-bold text-slate-300 mt-2 uppercase tracking-widest">
                            <span>100</span>
                            <span>2000 Max</span>
                        </div>
                    </div>

                    <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">3. Catering Menu Tier</label>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { name: 'Economy', price: 1200, icon: <Layout size={14}/> },
                                { name: 'Standard', price: 1800, icon: <CheckCircle2 size={14}/> },
                                { name: 'Premium', price: 2800, icon: <Sparkles size={14}/> }
                            ].map(tier => (
                                <button key={tier.name} onClick={() => setMenuTier(tier.name)} className={`p-4 rounded-2.5xl border-2 flex flex-col items-center gap-2 transition-all ${menuTier === tier.name ? 'border-emerald-600 bg-white text-emerald-800 shadow-lg' : 'border-transparent bg-white/50 text-slate-400'}`}>
                                    {tier.icon}
                                    <span className="text-xs font-bold">{tier.name}</span>
                                    <span className="text-[8px] font-bold opacity-60">Rs. {tier.price}/head</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">4. Premium Experience Add-ons</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[
                                { id: 'catering', label: 'Catering', icon: <Heart size={16}/> },
                                { id: 'lighting', label: 'Lighting', icon: <Zap size={16}/> },
                                { id: 'photography', label: 'Photo/Video', icon: <Camera size={16}/> },
                                { id: 'airConditioning', label: 'AC/Heat', icon: <Palette size={16}/> }
                            ].map(addon => (
                                <div key={addon.id} onClick={() => setAddons(p => ({...p, [addon.id]: !p[addon.id]}))} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center gap-2 text-center ${addons[addon.id] ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-white bg-white/40 text-slate-300 hover:border-slate-200'}`}>
                                    {addon.icon}
                                    <span className="text-[10px] font-bold">{addon.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-emerald-950 p-8 md:p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Calculator size={200} />
                </div>
                
                <div className="relative z-10">
                    <h4 className="text-2xl font-serif font-bold text-amber-400 mb-2">Estimated Total</h4>
                    <p className="text-[10px] text-emerald-400/60 tracking-[0.2em] uppercase mb-10">Calculated for {eventType} in {timeSlot}</p>
                    
                    <div className="space-y-5">
                        <div className="flex justify-between items-center py-3 border-b border-white/5">
                            <span className="text-emerald-100/40 text-sm font-medium">Average Base Hall</span>
                            <span className="font-bold text-emerald-50">Rs. {timeSlot === 'Morning' ? '120,000' : '180,000'}</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-white/5">
                            <span className="text-emerald-100/40 text-sm font-medium">
                                {menuTier} Menu ({guestCount} Guests)
                            </span>
                            <span className="font-bold text-emerald-50">
                                Rs. {(guestCount * (menuTier === 'Economy' ? 1200 : menuTier === 'Standard' ? 1800 : 2800)).toLocaleString()}
                            </span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-white/5">
                            <span className="text-emerald-100/40 text-sm font-medium">Add-ons & Premium Decor</span>
                            <span className="font-bold text-emerald-50">
                                Rs. {(
                                    (addons.lighting ? 30000 : 0) + 
                                    (addons.photography ? 50000 : 0) + 
                                    (addons.airConditioning ? 40000 : 0) + 
                                    (eventType === 'Wedding' ? 80000 : 40000)
                                ).toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center relative z-10">
                    <div className="inline-block bg-emerald-900/50 backdrop-blur-md px-8 py-4 rounded-3xl border border-white/10 mb-8">
                        <p className="text-xs text-amber-500 uppercase tracking-widest font-black mb-1">Total Budget</p>
                        <p className="text-5xl md:text-6xl font-black text-white">
                            Rs. {(
                                (timeSlot === 'Morning' ? 120000 : 180000) + 
                                (guestCount * (menuTier === 'Economy' ? 1200 : menuTier === 'Standard' ? 1800 : 2800)) + 
                                (addons.lighting ? 30000 : 0) + 
                                (addons.photography ? 50000 : 0) + 
                                (addons.airConditioning ? 40000 : 0) + 
                                (eventType === 'Wedding' ? 80000 : 40000)
                            ).toLocaleString()}
                        </p>
                    </div>
                    <a href="#halls" className="block w-full py-6 bg-amber-500 text-emerald-950 rounded-[2rem] font-black text-lg hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/20 active:scale-95">
                        Explore Matching Halls
                    </a>
                    <p className="text-[9px] text-emerald-100/30 mt-6 uppercase tracking-widest font-bold">Prices vary by specific hall selection and location</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Calendar Section */}
      <section id="calendar" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-[0.4em] mb-4">Availability</h3>
                    <h2 className="text-4xl font-bold font-serif text-slate-800">Smart Booking Calendar</h2>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-400 rounded-full"></div><span className="text-xs font-bold text-slate-500">Booked</span></div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-400 rounded-full"></div><span className="text-xs font-bold text-slate-500">Available</span></div>
                </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 overflow-x-auto">
                <div className="grid grid-cols-7 gap-4 min-w-[800px]">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                        <div key={d} className="text-center text-[10px] font-black uppercase text-slate-400 tracking-widest py-2 border-b border-slate-50">{d}</div>
                    ))}
                    {currentMonthDays.map((date, idx) => (
                        <div key={date} className={`h-24 rounded-2xl p-4 flex flex-col justify-between border relative group transition-all hover:shadow-lg ${getDayStatus(date) === 'booked' ? 'bg-red-50 border-red-100' : 'bg-slate-50 border-slate-100 hover:bg-white'}`}>
                            <span className="font-bold text-slate-800">{idx + 1}</span>
                            <div className="flex justify-between items-end">
                                <div className={`w-2 h-2 rounded-full ${getDayStatus(date) === 'booked' ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                                {getDayStatus(date) === 'booked' ? (
                                    <span className="text-[8px] font-black uppercase text-red-600">Locked</span>
                                ) : (
                                    <span className="text-[8px] font-black uppercase text-emerald-600">Open</span>
                                )}
                            </div>
                            {getDayStatus(date) === 'booked' && (
                                <div className="absolute inset-x-0 bottom-0 p-2 bg-red-600 text-white rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-[8px] text-center font-bold">Event Logged</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Halls Filter & Gallery */}
      <section id="halls" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <p className="text-xs font-bold text-amber-600 uppercase tracking-[0.25em] mb-4">Curated Venues</p>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 font-serif">Explore the Collection</h2>
            </div>
            <div className="flex bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar">
              {['all', 'Peshawar', 'Islamabad', 'Lahore'].map(city => (
                <button key={city} onClick={() => setSelectedCity(city)} className={`px-8 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${selectedCity === city ? 'bg-emerald-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}>
                  {city === 'all' ? 'All' : city}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredHalls.map((hall, idx) => (
              <motion.div 
                key={hall.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer" 
                onClick={() => setSelectedHall(hall)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={getHallImage(hall.name)} alt={hall.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 z-20 px-4 py-1.5 bg-white/95 backdrop-blur-sm rounded-full shadow-lg">
                    <span className="text-[10px] font-bold text-emerald-900 uppercase tracking-widest">{hall.city}</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-emerald-950 text-2xl font-serif">{hall.name}</h3>
                    <div className="flex items-center gap-1.5 bg-amber-50 text-amber-600 rounded-full px-2 py-0.5">
                      <Star size={10} fill="currentColor" />
                      <span className="text-[10px] font-black">{hall.rating || '4.0'}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs mb-8">
                    <MapPin size={14} className="text-emerald-700 shrink-0" />
                    <span className="truncate">{hall.location}</span>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl">
                      <Users size={14} className="text-emerald-700" />
                      <span className="text-xs font-bold text-emerald-800">{hall.capacity}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-emerald-800 text-xl">Rs. {Number(hall.base_price).toLocaleString()}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Base Pkg</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Feedback Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-100/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-[0.4em] mb-4">Feedback</h3>
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-slate-800">What Our Clients Say</h2>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"><img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user"/></div>)}
               </div>
               <div>
                  <p className="text-sm font-bold text-slate-800">500+ Happy Customers</p>
                  <div className="flex text-amber-500"><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/></div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sameer Jamil', role: 'Groom', text: 'EventAura made my wedding planning so seamless. The budget calculator was spot on and the venue was exactly as described.', rating: 5 },
              { name: 'Ayesha Khan', role: 'Event Manager', text: 'As a professional, I find their dashboard incredibly useful. Real-time availability saves me hours of phone calls.', rating: 5 },
              { name: 'Dr. Rizwan', role: 'Father of Bride', text: 'Highly recommend! The transparency in pricing and the virtual gallery helped us choose the perfect hall from Kohat.', rating: 4 }
            ].map((f, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="p-10 rounded-[3rem] bg-white shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between">
                <div>
                   <div className="flex gap-1 mb-6">
                      {[...Array(f.rating)].map((_, j) => <Star key={j} size={14} className="text-amber-500" fill="currentColor" />)}
                   </div>
                   <p className="text-slate-600 leading-relaxed italic mb-8">"{f.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center font-bold text-emerald-700">{f.name[0]}</div>
                   <div>
                      <p className="font-bold text-slate-800 text-sm">{f.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{f.role}</p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section id="portfolio" className="py-24 bg-emerald-950 text-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
                <h3 className="text-xs font-bold text-amber-500 uppercase tracking-[0.4em] mb-4">Visual Records</h3>
                <h2 className="text-4xl md:text-6xl font-black font-serif">Hall Portfolio</h2>
            </div>

            <div className="gallery-grid">
                {[
                    { title: 'Grand Marquee', type: 'Wedding', img: '/images/halls/pearl_continental.png', details: '1000+ Guests • VIP Decor • Central HVAC' },
                    { title: 'Royal Hall', type: 'Barat', img: '/images/halls/diamond_marquee.png', details: '800 Guests • Traditional Theme • Large Stage' },
                    { title: 'Celebration Venue', type: 'Birthday', img: '/images/halls/birthday_party.png', details: '200 Guests • Ambient Lighting • Buffet Service' },
                    { title: 'The Executive', type: 'Corporate', img: '/images/halls/business_party.png', details: '500 Guests • High-end AV • Catering Included' },
                    { title: 'Nishter Marquee', type: 'Wedding', img: '/images/halls/alnoor_banquet.png', details: '1200 Guests • Open Garden • Valet Parking' },
                    { title: 'Continental Hall', type: 'Reception', img: '/images/halls/kohat_continental.png', details: '600 Guests • Modern Design • Premium Suites' }
                ].map((item, i) => (
                    <motion.div key={i} whileHover={{ scale: 1.02 }} className="group relative h-96 rounded-[2.5rem] overflow-hidden">
                        <img src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110 duration-700 opacity-60" alt={item.title} />
                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent"></div>
                        <div className="absolute inset-0 p-10 flex flex-col justify-end">
                            <span className="text-[10px] uppercase font-bold text-amber-500 tracking-[0.3em] mb-2">{item.type}</span>
                            <h4 className="text-2xl font-bold font-serif mb-2">{item.title}</h4>
                            <p className="text-xs text-emerald-100/60 font-medium mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{item.details}</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-amber-500 group-hover:text-emerald-950 transition-all">
                                    <Camera size={18} />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">View Gallery</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="map" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-4xl font-bold text-emerald-950 font-serif mb-4">Strategic Locations</h2>
              <p className="text-slate-500">Easily find venues across Peshawar and Kohat. Every location is verified for accessibility and convenience.</p>
            </div>
            <div className="flex gap-4">
                <div className="flex items-center gap-3 px-6 py-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <MapPin className="text-emerald-700" />
                    <span className="text-sm font-bold text-emerald-900">12 Verified Spots</span>
                </div>
            </div>
          </div>

          <div className="rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-50" style={{height: '450px'}}>
            <MapContainer center={mapCenter} zoom={mapZoom} style={{height: '100%', width: '100%'}} key={`${selectedCity}-${mapCenter[0]}`}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredHalls.filter(h => h.latitude && h.longitude).map(hall => (
                <Marker key={hall.id} position={[Number(hall.latitude), Number(hall.longitude)]} icon={hallIcon}>
                  <Popup>
                    <div style={{minWidth: '220px', padding: '15px'}}>
                      <h3 style={{fontWeight: '900', fontSize: '18px', color: '#064e3b', marginBottom: '8px', fontFamily: 'serif'}}>{hall.name}</h3>
                      <p style={{fontSize: '12px', color: '#64748b', marginBottom: '15px'}}>{hall.location}</p>
                      <div className="flex justify-between items-center bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                        <span style={{fontSize: '14px', fontWeight: '900', color: '#065f46'}}>Rs. {Number(hall.base_price).toLocaleString()}</span>
                        <a href={`tel:${hall.phone}`} className="w-8 h-8 bg-emerald-800 text-white rounded-lg flex items-center justify-center hover:bg-emerald-700 shadow-md transform active:scale-90 transition-all">
                          <Phone size={14} />
                        </a>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-white pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/50">
                  <Sparkles size={24} className="text-amber-400" />
                </div>
                <div>
                  <h4 className="text-3xl font-bold font-serif leading-none">EventAura</h4>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold mt-1">SaaS Management</p>
                </div>
              </div>
              <p className="text-emerald-100/50 max-w-sm leading-relaxed text-lg mb-10">
                Leading the digital transformation of weddings and corporate events in KP. Built for perfection, tailored for you.
              </p>
              <div className="flex gap-4">
                  {[MessageCircle, ShieldCheck, Tag].map((Icon, idx) => (
                      <div key={idx} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5 cursor-pointer">
                          <Icon size={20} className="text-emerald-400" />
                      </div>
                  ))}
              </div>
            </div>
            <div>
              <h5 className="font-bold text-white mb-8 uppercase tracking-widest text-xs">Resources</h5>
              <ul className="space-y-4 text-emerald-100/60 font-medium">
                {['Halls', 'Calendar', 'Portfolio', 'Budget'].map(link => (
                  <li key={link}><a href={`#${link.toLowerCase()}`} className="hover:text-amber-400 transition-all">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-8 uppercase tracking-widest text-xs">Contact Support</h5>
              <div className="space-y-6">
                  <div className="flex gap-4">
                      <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center shrink-0">
                          <Phone size={18} className="text-amber-400" />
                      </div>
                      <div>
                          <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Call Center</p>
                          <p className="font-bold text-emerald-50">+92 312 4567890</p>
                      </div>
                  </div>
                  <div className="flex gap-4">
                      <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center shrink-0">
                          <MessageCircle size={18} className="text-emerald-400" />
                      </div>
                      <div>
                          <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">WhatsApp</p>
                          <p className="font-bold text-emerald-50">Online 24/7</p>
                      </div>
                  </div>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-100/30">
            <p>© 2026 EventAura. Developed by Team Advanced.</p>
            <div className="flex gap-10">
              <Link to="/" className="hover:text-amber-400">Admin Gateway</Link>
              <a href="#" className="hover:text-amber-400">Master Terms</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Advanced Booking Modal - Package Builder & Theme Selection */}
      <AnimatePresence>
        {selectedHall && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-emerald-950/95 backdrop-blur-xl" onClick={() => { if(!isBooking) setSelectedHall(null); }}></div>
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative bg-white rounded-[3.5rem] shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                
                {/* Left Side: Images & Summary */}
                <div className="hidden lg:block relative h-[90vh] bg-emerald-900 border-r border-slate-100 overflow-y-auto custom-scrollbar">
                  <div className="h-96 relative">
                    <img src={getHallImage(selectedHall.name)} alt={selectedHall.name} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent"></div>
                    <div className="absolute bottom-8 left-10 text-white">
                        <span className="px-3 py-1 bg-amber-500 rounded-full text-[10px] font-black uppercase tracking-widest text-emerald-950 mb-2 inline-block">Featured Venue</span>
                        <h3 className="text-4xl font-bold font-serif">{selectedHall.name}</h3>
                    </div>
                  </div>
                  
                  <div className="p-10 text-white space-y-10">
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest text-emerald-400 mb-4">Package Breakdown</h4>
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm py-2 border-b border-white/10 text-emerald-100/60"><span>Base Price</span><span>Rs. {Number(selectedHall.base_price).toLocaleString()}</span></div>
                            <div className="flex justify-between text-sm py-2 border-b border-white/10 text-emerald-100/60"><span>{selectedPackage} Decor</span><span>Rs. {packages.find(p => p.name === selectedPackage).price.toLocaleString()}</span></div>
                            {addons.catering && <div className="flex justify-between text-sm py-2 border-b border-white/10 text-emerald-100/60"><span>Catering ({guestCount} x 1500)</span><span>Rs. {(guestCount * 1500).toLocaleString()}</span></div>}
                            {addons.lighting && <div className="flex justify-between text-sm py-2 border-b border-white/10 text-emerald-100/60"><span>Lighting Add-on</span><span>Rs. 20,000</span></div>}
                        </div>
                    </div>
                    
                    <div className="bg-emerald-800 p-8 rounded-[2.5rem] border border-white/10">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-2">Grand Estimated Total</p>
                        <p className="text-4xl font-black">Rs. {calculatedCosts.total.toLocaleString()}</p>
                        <p className="text-[10px] text-emerald-300/50 mt-4 italic font-medium">* Price is subject to change based on selected dates and customizations.</p>
                    </div>

                    {!isBooking && (
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                            <h5 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><Layout size={14}/> Venue Description</h5>
                            <p className="text-sm text-emerald-100/50 leading-relaxed leading-[1.8]">{selectedHall.description || "The gold standard for celebrations in KP. Luxurious interiors with world-class hospitality services."}</p>
                        </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Interactive Forms */}
                <div className="p-10 lg:p-14 h-[90vh] overflow-y-auto custom-scrollbar">
                    <button onClick={() => setSelectedHall(null)} className="absolute top-8 right-8 w-12 h-12 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-all z-20">
                        <X size={20} />
                    </button>

                    {!isBooking ? (
                        /* Step 1: Package Customization */
                        <div className="space-y-12 pb-10">
                            <div>
                                <h3 className="text-3xl font-black font-serif text-slate-800 mb-2">Build Your Package</h3>
                                <p className="text-slate-500 text-sm">Select your preferences to get an instant quote.</p>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">1. Decoration Level</label>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {packages.map(p => (
                                            <div key={p.name} onClick={() => setSelectedPackage(p.name)} className={`package-card ${selectedPackage === p.name ? 'selected' : ''}`}>
                                                <h5 className="font-serif text-lg font-black text-slate-800">{p.name}</h5>
                                                <p className="text-xs text-slate-400 mt-1">{p.desc}</p>
                                                <p className="font-black text-emerald-700 mt-4">+ Rs. {p.price.toLocaleString()}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">2. Guest Count ({guestCount})</label>
                                        <input type="range" min="100" max="1500" step="50" value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-800" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">3. Time of Day</label>
                                        <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                                            {['Morning', 'Evening', 'Full Day'].map(d => (
                                                <button key={d} onClick={() => setTimeDuration(d)} className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${timeDuration === d ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{d}</button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">4. Select Event Theme</label>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {themes.map(t => (
                                            <div key={t.name} onClick={() => setSelectedTheme(t.name)} className={`p-4 rounded-2.5xl border-2 cursor-pointer transition-all ${selectedTheme === t.name ? `bg-white ${t.accent} ${t.border}` : 'bg-slate-50 border-transparent text-slate-400'}`}>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Palette size={14} />
                                                    <h6 className="font-bold text-sm">{t.name}</h6>
                                                </div>
                                                <p className="text-[10px] leading-tight font-medium opacity-80">{t.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-100">
                                <button onClick={() => setIsBooking(true)} className="w-full bg-emerald-800 text-white py-6 rounded-3xl font-black text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-4 group">
                                    <span>Proceed to Official Booking</span>
                                    <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-6">Package can be edited later with our representative</p>
                            </div>
                        </div>
                    ) : (
                        /* Step 2: Customer Official Info */
                        <form onSubmit={handleBookingSubmit} className="space-y-10">
                            <div>
                                <button onClick={() => setIsBooking(false)} className="text-xs font-bold text-emerald-700 uppercase tracking-widest hover:underline flex items-center gap-2 mb-4">← Back to Package Builder</button>
                                <h3 className="text-3xl font-black font-serif text-slate-800 mb-2">Secure Your Date</h3>
                                <p className="text-slate-500 text-sm">Please provide your legal credentials for the official booking log.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">Full Name (Legal)</label>
                                        <input type="text" value={customerInfo.name} onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all font-medium" placeholder="E.g. Ahmed Khan" required />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">Mobile Number</label>
                                        <input type="tel" value={customerInfo.phone} onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all font-medium" placeholder="+92 3XX XXXXXXX" required />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">Event Date</label>
                                        <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all font-medium" required />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">CNIC (Optional)</label>
                                        <input type="text" value={customerInfo.cnic} onChange={(e) => setCustomerInfo({...customerInfo, cnic: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all font-medium" placeholder="42101-XXXXXXX-X" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex gap-4">
                                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shrink-0 text-white"><ShieldCheck size={18} /></div>
                                <div className="text-xs text-amber-800 leading-relaxed font-medium">
                                    By clicking confirm, you agree to our <strong>Master Event Terms</strong>. 
                                    A token advance payment is required to lock the date after our team validates your credentials.
                                </div>
                            </div>

                            <div className="pt-6">
                                <button type="submit" className="w-full bg-emerald-800 text-white py-6 rounded-3xl font-black text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-4">
                                    Confirm Official Booking
                                </button>
                                
                                <a 
                                  href={`https://wa.me/923124567890?text=I'm interested in booking ${selectedHall.name} for ${eventType} on ${eventDate}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-4 w-full bg-white border border-slate-200 text-slate-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all"
                                >
                                    <MessageCircle className="text-[#25D366]" />
                                    <span>Inquiry via WhatsApp</span>
                                </a>
                            </div>
                        </form>
                    )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Website;
