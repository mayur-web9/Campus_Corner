import { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, IndianRupee, Clock, Leaf, Users, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CampusSavingsCalculator() {
  const [studentCount, setStudentCount] = useState(450);
  const [mealRate, setMealRate] = useState(110);
  const studentsId = useId();
  const mealRateId = useId();

  // Calculations based on industry averages (30-35% waste reduction, 15m to <1m queue reduction)
  const monthlyFoodWasteSavedKg = Math.round(studentCount * 3.8);
  const monthlyBudgetSaved = Math.round(studentCount * mealRate * 30 * 0.18);
  const annualSavings = Math.round(monthlyBudgetSaved * 10);
  const tokensEliminated = (studentCount * 3 * 30).toLocaleString('en-IN');
  const hoursSavedPerMonth = Math.round(studentCount * 0.45);

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 border border-slate-200 shadow-xl shadow-slate-200/50 text-slate-900 relative overflow-hidden w-full">
      {/* Decorative ambient background glows */}
      <div className="absolute -top-24 -right-24 w-72 sm:w-80 h-72 sm:h-80 bg-red-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 sm:w-80 h-72 sm:h-80 bg-orange-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Sliders Column */}
        <div className="lg:col-span-6 space-y-6 sm:space-y-7">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-red-600" /> ROI & Waste Impact Calculator
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
              See What Your Campus Saves
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
              Slide to match your hostel capacity. Campus Corner pays for itself in food waste reduction alone within the first 3 weeks.
            </p>
          </div>

          {/* Slider 1: Students */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/90 space-y-3 shadow-sm">
            <div className="flex justify-between items-center">
              <label htmlFor={studentsId} className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-2">
                <Users className="w-4 h-4 text-red-600" />
                Hostel Student Strength
              </label>
              <span className="text-lg sm:text-xl font-black text-red-600 font-mono">
                {studentCount.toLocaleString('en-IN')} <span className="text-xs font-semibold text-slate-500 font-sans">students</span>
              </span>
            </div>
            <input
              id={studentsId}
              type="range"
              min={50}
              max={2500}
              step={25}
              value={studentCount}
              onChange={(e) => setStudentCount(Number(e.target.value))}
              aria-label="Hostel Student Strength"
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600 hover:accent-red-700"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-semibold font-mono">
              <span>50</span>
              <span>750</span>
              <span>1,500</span>
              <span>2,500+</span>
            </div>
          </div>

          {/* Slider 2: Daily Meal Cost */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/90 space-y-3 shadow-sm">
            <div className="flex justify-between items-center">
              <label htmlFor={mealRateId} className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-red-600" />
                Avg. Daily Meal Rate
              </label>
              <span className="text-lg sm:text-xl font-black text-red-600 font-mono">
                ₹{mealRate} <span className="text-xs font-semibold text-slate-500 font-sans">/day</span>
              </span>
            </div>
            <input
              id={mealRateId}
              type="range"
              min={50}
              max={250}
              step={5}
              value={mealRate}
              onChange={(e) => setMealRate(Number(e.target.value))}
              aria-label="Avg Daily Meal Rate"
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600 hover:accent-red-700"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-semibold font-mono">
              <span>₹50/day</span>
              <span>₹120/day</span>
              <span>₹180/day</span>
              <span>₹250/day</span>
            </div>
          </div>
        </div>

        {/* Results Card Column */}
        <div className="lg:col-span-6">
          <div className="bg-gradient-to-br from-red-600 via-red-600 to-rose-700 rounded-2xl p-6 sm:p-8 text-white shadow-xl shadow-red-600/25 space-y-6">
            <div className="border-b border-white/20 pb-5">
              <span className="text-xs font-bold uppercase tracking-wider text-red-100 block">Estimated Annual Savings</span>
              <motion.div
                key={annualSavings}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-mono mt-1"
              >
                ₹{annualSavings.toLocaleString('en-IN')}
                <span className="text-sm font-semibold text-red-100 font-sans ml-2">/year</span>
              </motion.div>
              <p className="text-xs text-red-100 flex items-center gap-1.5 mt-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> Direct food inventory & waste savings
              </p>
            </div>

            {/* 4 Impact metric chips */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 sm:p-4 border border-white/20">
                <div className="flex items-center gap-2 text-red-100 mb-1">
                  <Leaf className="w-4 h-4 text-emerald-300" />
                  <span className="text-[11px] font-bold uppercase">Food Saved</span>
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white font-mono">
                  ~{monthlyFoodWasteSavedKg.toLocaleString('en-IN')} kg
                </div>
                <p className="text-[10px] text-red-200 mt-0.5">per month</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 sm:p-4 border border-white/20">
                <div className="flex items-center gap-2 text-red-100 mb-1">
                  <TrendingDown className="w-4 h-4 text-amber-300" />
                  <span className="text-[11px] font-bold uppercase">Monthly Cut</span>
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white font-mono">
                  ₹{monthlyBudgetSaved.toLocaleString('en-IN')}
                </div>
                <p className="text-[10px] text-red-200 mt-0.5">budget saved</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 sm:p-4 border border-white/20">
                <div className="flex items-center gap-2 text-red-100 mb-1">
                  <Clock className="w-4 h-4 text-white" />
                  <span className="text-[11px] font-bold uppercase">Admin Hours</span>
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white font-mono">
                  {hoursSavedPerMonth} hrs
                </div>
                <p className="text-[10px] text-red-200 mt-0.5">reclaimed monthly</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 sm:p-4 border border-white/20">
                <div className="flex items-center gap-2 text-red-100 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span className="text-[11px] font-bold uppercase">Paper Tokens</span>
                </div>
                <div className="text-lg sm:text-xl font-extrabold text-white font-mono">
                  {tokensEliminated}
                </div>
                <p className="text-[10px] text-red-200 mt-0.5">slips eliminated/mo</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#preview"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white hover:bg-red-50 font-bold text-xs sm:text-sm text-red-600 shadow-md transition-all active:scale-98"
              >
                <span>Test Live Role Sandbox Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
