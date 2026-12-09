import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, CheckCircle2, Coffee, Sun, Moon, ShieldCheck, Flame, Zap } from 'lucide-react';

type MealKey = 'breakfast' | 'lunch' | 'dinner';

const MEAL_INFO = {
  breakfast: {
    label: 'Breakfast',
    time: '7:30 - 9:30 AM',
    items: 'Masala Dosa, Sambar, Coconut Chutney & Filter Coffee',
    cals: '420 kcal',
    icon: Coffee,
    color: 'from-amber-500 to-orange-500',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  lunch: {
    label: 'Lunch',
    time: '12:30 - 2:30 PM',
    items: 'Shahi Paneer, Dal Makhani, Jeera Rice, Phulka & Gulab Jamun',
    cals: '680 kcal',
    icon: Sun,
    color: 'from-red-500 to-rose-600',
    badge: 'bg-red-50 text-red-700 border-red-200',
  },
  dinner: {
    label: 'Dinner',
    time: '7:30 - 9:30 PM',
    items: 'Hyderabadi Veg Biryani, Mirchi Ka Salan, Raita & Garlic Naan',
    cals: '590 kcal',
    icon: Moon,
    color: 'from-indigo-500 to-purple-600',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
};

export default function HeroLivePass() {
  const [selectedMeal, setSelectedMeal] = useState<MealKey>('lunch');
  const [verified, setVerified] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const info = MEAL_INFO[selectedMeal];
  const Icon = info.icon;

  const triggerVerification = () => {
    setVerified(true);
    setTimeout(() => setVerified(false), 2400);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Floating badges (visible on large screens only to prevent mobile overflow) */}
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute -top-5 -left-6 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl text-xs font-bold text-slate-800"
      >
        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
        <span className="text-slate-600">Scan Latency:</span>
        <span className="text-emerald-600 font-mono">0.38s ⚡</span>
      </motion.div>

      <motion.div
        animate={{ y: [4, -4, 4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex absolute -bottom-5 -right-6 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl text-xs font-bold text-slate-800"
      >
        <ShieldCheck className="w-4 h-4 text-red-500" />
        <span>Anti-Double Swipe Lock ✓</span>
      </motion.div>

      {/* Main interactive pass card */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-3.5 sm:p-5 shadow-2xl shadow-slate-200/80 relative overflow-hidden w-full">
        {/* Top interactive session switcher pills */}
        <div className="flex items-center justify-between gap-1 sm:gap-2 mb-3 bg-slate-50 p-1 sm:p-1.5 rounded-2xl border border-slate-100">
          {(['breakfast', 'lunch', 'dinner'] as MealKey[]).map((meal) => {
            const m = MEAL_INFO[meal];
            const MIcon = m.icon;
            const active = selectedMeal === meal;
            return (
              <button
                key={meal}
                onClick={() => { setSelectedMeal(meal); setVerified(false); }}
                className={`flex-1 flex items-center justify-center gap-1 sm:gap-1.5 py-1.5 sm:py-2 px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer min-w-0 ${active
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80 scale-[1.02]'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/60'
                  }`}
              >
                <MIcon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-red-600' : 'text-slate-400'}`} />
                <span className="capitalize truncate">{meal}</span>
              </button>
            );
          })}
        </div>

        {/* Live pass frame */}
        <div className="relative rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/80 p-3 sm:p-4 border border-slate-200/80">
          <div className="flex items-center justify-between gap-2 mb-2.5 border-b border-slate-200 pb-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-red-600 flex items-center justify-center text-white shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 block leading-tight truncate">Sample Meal Pass</span>
                <span className="text-[10px] text-slate-400 font-mono block">{info.time}</span>
              </div>
            </div>
            <div className="text-right font-mono flex items-center gap-1.5 shrink-0">
              <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 uppercase">
                Display Only
              </span>
              <span className="text-[10px] font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 hidden sm:inline-block">
                {time || '12:45:10 PM'}
              </span>
            </div>
          </div>

          {/* QR Code Container with interactive laser line */}
          <div className="relative bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-inner flex flex-col items-center justify-center my-2.5 group">
            <div className="relative p-1">
              <QrCode className="w-28 h-28 sm:w-32 sm:h-32 text-slate-900 transition-transform duration-300 group-hover:scale-105" />

              {/* Animated Laser beam */}
              <motion.div
                animate={{ top: ['0%', '95%', '0%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_8px_rgba(239,68,68,0.8)] pointer-events-none"
              />
            </div>

            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[9px] text-slate-400 font-mono tracking-wider">SAMPLE-PREVIEW-ONLY</span>
              <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.2 rounded font-bold">EXAMPLE</span>
            </div>

            {/* Verification celebration overlay */}
            <AnimatePresence>
              {verified && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center text-white p-3 sm:p-4 text-center z-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-1.5" />
                  </motion.div>
                  <p className="font-extrabold text-sm text-white">Simulated Scan Demo</p>
                  <p className="text-[10px] text-slate-300 mt-0.5 max-w-[190px] leading-tight">
                    Display Example Only • No real meal approved or deducted
                  </p>
                  <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full mt-1.5 font-mono text-emerald-300">
                    Latency: 0.38s (Simulated)
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Student details info */}
          <div className="bg-white rounded-xl p-2.5 border border-slate-200/80 flex items-center justify-between text-xs mb-2.5 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-red-600 to-orange-500 text-white font-bold flex items-center justify-center text-xs shadow-sm shrink-0">
                RS
              </div>
              <div className="min-w-0">
                <p className="font-bold text-slate-900 text-xs leading-none truncate">Rahul Sharma (Demo)</p>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate">Room A-204 • STU001</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-bold text-[10px] border border-slate-200 shrink-0">
              Sample Pass
            </span>
          </div>

          {/* Today's Dish summary preview */}
          <div className="bg-red-50/60 rounded-xl p-2 border border-red-100 flex items-center justify-between text-[10px] sm:text-[11px] text-slate-700 gap-2">
            <div className="truncate min-w-0">
              <span className="font-bold text-red-700">Menu: </span>
              <span className="text-slate-600 truncate">{info.items}</span>
            </div>
            <span className="font-bold text-red-600 shrink-0 font-mono flex items-center gap-1">
              <Flame className="w-3 h-3 text-orange-500 shrink-0" /> {info.cals}
            </span>
          </div>
        </div>

        {/* Action button to test scanner */}
        <button
          onClick={triggerVerification}
          className="mt-3 w-full py-2.5 sm:py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5 fill-white shrink-0" />
          <span className="truncate">Simulate Staff Scan</span>
        </button>
      </div>
    </div>
  );
}
