import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import {
  GraduationCap, ShieldCheck, ChefHat, QrCode, CheckCircle2,
  AlertTriangle, TrendingUp, Sparkles, Zap, ArrowRight, Clock,
  Coffee, Sun, Moon, Users, CreditCard, Ticket,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RoleSimulator() {
  const [activeTab, setActiveTab] = useState<'student' | 'staff' | 'admin'>('student');
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');
  const [qrUrl, setQrUrl] = useState('');
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success' | 'duplicate'>('idle');
  const [recentScans, setRecentScans] = useState([
    { id: '1', name: 'Rahul Sharma', code: 'STU001', room: 'A-204', time: 'Just now' },
    { id: '2', name: 'Aman Verma', code: 'STU002', room: 'A-102', time: '1 min ago' },
    { id: '3', name: 'Priya Patel', code: 'STU003', room: 'B-305', time: '3 mins ago' },
  ]);

  useEffect(() => {
    QRCode.toDataURL(
      JSON.stringify({ app: 'CampusCorner_DEMO', type: 'sample_display_only', valid: false, meal: selectedMeal, note: 'UI Demo Sample Only' }),
      { width: 200, margin: 2, color: { dark: '#0F172A', light: '#FFFFFF' } }
    ).then(setQrUrl).catch(console.error);
  }, [selectedMeal]);

  const handleScan = (type: 'success' | 'duplicate') => {
    setScanStatus('scanning');
    setTimeout(() => {
      setScanStatus(type);
      if (type === 'success') {
        setRecentScans((prev) => [
          { id: String(Date.now()), name: 'Ananya Deshmukh', code: 'STU042', room: 'C-108', time: 'Just now' },
          ...prev.slice(0, 3),
        ]);
      }
    }, 400);
  };

  const tabs = [
    { key: 'student', label: 'Student', icon: GraduationCap, activeClass: 'bg-red-600 text-white shadow-sm shadow-red-600/25' },
    { key: 'staff', label: 'Mess Staff', icon: ChefHat, activeClass: 'bg-orange-500 text-white shadow-sm shadow-orange-500/25' },
    { key: 'admin', label: 'Admin', icon: ShieldCheck, activeClass: 'bg-slate-800 text-white' },
  ] as const;

  return (
    <div className="w-full max-w-5xl mx-auto">

      {/* Tab Switcher */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm mb-6 sm:mb-8 max-w-sm sm:max-w-md mx-auto">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => { setActiveTab(t.key); setScanStatus('idle'); }}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 flex-1 justify-center ${isActive ? t.activeClass : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Simulator Shell */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xl overflow-hidden">

        {/* Browser Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="ml-2 text-[10px] sm:text-xs font-mono text-slate-400 hidden sm:block">
              {activeTab === 'student' && 'campus-corner.app/student/dashboard'}
              {activeTab === 'staff' && 'campus-corner.app/staff/scanner'}
              {activeTab === 'admin' && 'campus-corner.app/admin/dashboard'}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live Demo
          </span>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">

          {/* ─── STUDENT TAB ─── */}
          {activeTab === 'student' && (
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-50 text-red-600 text-[10px] sm:text-xs font-semibold mb-3 border border-red-200">
                    <Sparkles className="w-3 h-3" /> Instant QR Pass
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">Frictionless Meal Check-in</h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                    Show your dynamic session-locked QR at the counter. No paper tokens, no queues.
                  </p>
                </div>

                {/* Active Plan Card */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Active Plan</span>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate">Monthly Full Board</h4>
                    <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">Valid until 28th Sep — 24 days left</p>
                  </div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] sm:text-xs font-bold border border-emerald-200 shrink-0">
                    72 Meals Left
                  </span>
                </div>

                {/* Meal Selector */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Select session for your pass:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { key: 'breakfast', label: 'Breakfast', icon: Coffee, time: '7:30–9:30 AM' },
                        { key: 'lunch', label: 'Lunch', icon: Sun, time: '12:30–2:30 PM' },
                        { key: 'dinner', label: 'Dinner', icon: Moon, time: '7:30–9:30 PM' },
                      ] as const
                    ).map((m) => {
                      const Icon = m.icon;
                      const active = selectedMeal === m.key;
                      return (
                        <button
                          key={m.key}
                          onClick={() => setSelectedMeal(m.key)}
                          className={`p-2.5 sm:p-3 rounded-xl text-left border transition-all ${active ? 'bg-red-600 border-red-600 text-white shadow-md shadow-red-600/25' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-red-300 hover:bg-red-50'
                            }`}
                        >
                          <div className="flex items-center gap-1.5 font-semibold text-xs sm:text-sm">
                            <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                            <span className="truncate">{m.label}</span>
                          </div>
                          <p className={`text-[9px] sm:text-[11px] mt-1 ${active ? 'text-red-200' : 'text-slate-400'}`}>{m.time}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Today's Menu */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Today's {selectedMeal}</span>
                    <span className="text-[10px] text-red-500 font-semibold">Chef Special 🍽️</span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-700">
                    {selectedMeal === 'breakfast' && 'Masala Dosa, Sambar, Coconut Chutney & Filter Coffee'}
                    {selectedMeal === 'lunch' && 'Shahi Paneer, Dal Makhani, Jeera Rice, Roti & Gulab Jamun'}
                    {selectedMeal === 'dinner' && 'Veg Biryani, Mirchi Salan, Raita, Garlic Naan & Kheer'}
                  </p>
                </div>

                <Link to="/login" className="btn-primary inline-flex items-center gap-2">
                  Access Student Portal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* QR Pass Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-[240px] sm:max-w-[260px] bg-slate-50 rounded-3xl p-5 border border-slate-200 text-center shadow-lg relative">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <img src="/images/campus-corner-mascot.png" alt="" className="w-5 h-5 rounded-md" />
                      <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500">Sample Pass</span>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-[9px] font-bold uppercase border border-amber-200 capitalize">
                      {selectedMeal} • Demo
                    </span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl inline-block shadow-sm border border-slate-100 my-1 relative group">
                    {qrUrl
                      ? <img src={qrUrl} alt="Sample QR" className="w-36 h-36 sm:w-40 sm:h-40 object-contain mx-auto" />
                      : <div className="w-36 h-36 sm:w-40 sm:h-40 bg-slate-100 flex items-center justify-center"><QrCode className="w-8 h-8 text-slate-400 animate-spin" /></div>
                    }
                  </div>
                  <div className="mt-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Display Example Only</span>
                    <p className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider mt-0.5">Rahul Sharma (STU001)</p>
                    <p className="text-xs font-mono font-bold text-red-600 tracking-widest">ROOM A-204</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-red-400" /> UI Preview</span>
                    <span className="text-amber-600 font-semibold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-[9px]">Sample QR</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── STAFF TAB ─── */}
          {activeTab === 'staff' && (
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">

              <div className="lg:col-span-6 space-y-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 text-orange-600 text-[10px] sm:text-xs font-semibold mb-3 border border-orange-200">
                    <Zap className="w-3 h-3" /> 0.4s Ultra-Fast Scan
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-slate-900">Counter Verification</h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                    Scan QRs from any webcam or tablet. Duplicate protection alerts fire instantly.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Simulate Scanner (UI Preview)</span>
                    <span className="text-[9px] font-bold text-slate-500 bg-slate-200/70 px-1.5 py-0.2 rounded">Demo Mode</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleScan('success')}
                      className="px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" /> Test Valid Scan
                    </button>
                    <button
                      onClick={() => handleScan('duplicate')}
                      className="px-3 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer"
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0" /> Test Duplicate
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Breakfast', count: '214', color: 'text-slate-600' },
                    { label: 'Lunch (Live)', count: '386', color: 'text-orange-600' },
                    { label: 'Dinner', count: '--', color: 'text-slate-300' },
                  ].map((s) => (
                    <div key={s.label} className="p-2.5 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
                      <span className={`text-[9px] sm:text-[10px] font-bold uppercase block ${s.color}`}>{s.label}</span>
                      <span className="text-lg sm:text-xl font-bold text-slate-900">{s.count}</span>
                    </div>
                  ))}
                </div>

                <Link to="/login" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-sm shadow-orange-500/25 transition active:scale-95">
                  Open Staff Terminal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Scanner Window */}
              <div className="lg:col-span-6">
                <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase">Scanner Preview</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 hidden sm:block">DEMO 12:30–14:30</span>
                  </div>

                  <div className="relative bg-white rounded-xl h-36 sm:h-44 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden mb-4">
                    {scanStatus === 'idle' && (
                      <div className="text-center space-y-2">
                        <QrCode className="w-9 h-9 text-slate-300 mx-auto animate-pulse" />
                        <p className="text-[11px] text-slate-400">Point QR at camera (Demo Mode)</p>
                      </div>
                    )}
                    {scanStatus === 'scanning' && (
                      <div className="text-center space-y-2">
                        <div className="w-7 h-7 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
                        <p className="text-[11px] text-orange-600 font-semibold">Simulating pass check…</p>
                      </div>
                    )}
                    {scanStatus === 'success' && (
                      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-1" />
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Simulated Scan Valid!</h4>
                        <p className="text-[10px] text-slate-600 mt-0.5">Ananya Deshmukh • C-108</p>
                        <p className="text-[9px] text-emerald-700 font-mono mt-1 font-semibold">[UI Preview • No meal deducted]</p>
                      </div>
                    )}
                    {scanStatus === 'duplicate' && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-center">
                        <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-1" />
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Duplicate Scan Prevented!</h4>
                        <p className="text-[10px] text-slate-600 mt-0.5">STU001 already checked in</p>
                        <p className="text-[9px] text-red-700 font-mono mt-1 font-semibold">[Double-swipe protection alert]</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Recent Scans</span>
                    {recentScans.map((s) => (
                      <div key={s.id} className="flex items-center justify-between text-[10px] sm:text-xs py-1.5 px-2.5 rounded-lg bg-white border border-slate-100 shadow-sm">
                        <span className="font-medium text-slate-700 truncate mr-2">{s.name} ({s.code})</span>
                        <span className="text-slate-400 shrink-0 hidden sm:block">{s.room}</span>
                        <span className="text-emerald-600 font-semibold shrink-0 ml-2">{s.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── ADMIN TAB ─── */}
          {activeTab === 'admin' && (
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">

              <div className="lg:col-span-6 space-y-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] sm:text-xs font-semibold mb-3 border border-slate-200">
                    <TrendingUp className="w-3 h-3" /> Hostel Intelligence
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-slate-900">Admin & Warden Dashboard</h3>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                    Full control over meal plans, revenue, menus, announcements, coupons, and tickets from one workspace.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Users, label: 'Active Residents', value: '485', sub: '+12% this month', tColor: 'text-red-600', bg: 'bg-red-50 border-red-200' },
                    { icon: CreditCard, label: 'Mess Revenue', value: '₹14.2L', sub: '100% automated', tColor: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
                    { icon: TrendingUp, label: 'Wastage Cut', value: '-34.8%', sub: 'Headcount forecasts', tColor: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
                    { icon: Ticket, label: 'Tickets Resolved', value: '98.2%', sub: 'Under 24h SLA', tColor: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <div key={m.label} className={`p-3 sm:p-4 rounded-xl border ${m.bg}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9px] sm:text-[10px] font-semibold text-slate-500 uppercase">{m.label}</span>
                          <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${m.tColor}`} />
                        </div>
                        <p className="text-lg sm:text-2xl font-extrabold text-slate-900">{m.value}</p>
                        <p className="text-[9px] sm:text-[10px] text-slate-500 mt-0.5">{m.sub}</p>
                      </div>
                    );
                  })}
                </div>

                <Link to="/login" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-semibold text-sm shadow-sm transition active:scale-95">
                  Launch Admin Workspace <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Admin Chart */}
              <div className="lg:col-span-6">
                <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Weekly Meal Turnout</h4>
                      <p className="text-[10px] text-slate-400">Live head-count — all dining blocks</p>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-red-50 text-red-600 text-[10px] font-bold border border-red-200">Realtime</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { day: 'Mon', count: 1240, max: 1450 },
                      { day: 'Tue', count: 1310, max: 1450 },
                      { day: 'Wed', count: 1290, max: 1450 },
                      { day: 'Thu', count: 1380, max: 1450 },
                      { day: 'Fri', count: 1420, max: 1450 },
                      { day: 'Sat (Special)', count: 1450, max: 1450 },
                    ].map((item, i) => (
                      <div key={item.day} className="space-y-1">
                        <div className="flex justify-between text-[10px] sm:text-xs font-semibold text-slate-500">
                          <span>{item.day}</span>
                          <span>{item.count.toLocaleString('en-IN')} meals</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${i === 5 ? 'bg-amber-500' : i === 4 ? 'bg-orange-500' : 'bg-red-600'}`}
                            style={{ width: `${(item.count / item.max) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-2.5 bg-white rounded-xl border border-slate-100 text-[10px] sm:text-xs text-slate-500 flex justify-between items-center shadow-sm">
                    <span>📢 "Special Biryani Feast — Saturday"</span>
                    <span className="text-slate-400">485 sent</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
