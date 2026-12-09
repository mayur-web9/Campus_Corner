import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import {
  QrCode, CreditCard, BarChart3, ShieldCheck,
  Vote, Ticket, Sparkles, ArrowRight, CheckCircle2, Zap,
  TrendingDown, Layers, Check, Clock, ChevronUp, Copy,
  CheckCheck
} from 'lucide-react';
import { toast } from 'sonner';
import LandingNavbar from '../../components/landing/LandingNavbar';
import RoleSimulator from '../../components/landing/RoleSimulator';
import HeroLivePass from '../../components/landing/HeroLivePass';
import CampusSavingsCalculator from '../../components/landing/CampusSavingsCalculator';

export default function Landing() {
  const { scrollYProgress } = useScroll();
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [pollVoted, setPollVoted] = useState<'A' | 'B' | null>('A');
  const [pollVotes, setPollVotes] = useState({ A: 78, B: 22 });

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('CAMPUS20');
    setCopiedCoupon(true);
    toast.success("Coupon code 'CAMPUS20' copied! 20% OFF applied.");
    setTimeout(() => setCopiedCoupon(false), 3000);
  };

  const handleVotePoll = (option: 'A' | 'B') => {
    setPollVoted(option);
    if (option === 'A') {
      setPollVotes({ A: 79, B: 21 });
      toast.success("Voted for Masala Dosa & Filter Coffee!");
    } else {
      setPollVotes({ A: 74, B: 26 });
      toast.success("Voted for Chole Bhature!");
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-red-100 selection:text-red-700 antialiased relative w-full overflow-x-clip">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 z-50 pointer-events-none"
      />

      <LandingNavbar />

      {/* ══════════════════════════════════════════════════════════
          HERO SECTION (ANIMATED + INTERACTIVE PASS)
      ══════════════════════════════════════════════════════════ */}
      <section className="relative pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-20 lg:pb-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-red-50/70 w-full">
        {/* Ambient Decorative Blobs */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-24 w-80 sm:w-96 h-80 sm:h-96 bg-red-200/50 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-48 -left-24 w-72 sm:w-80 h-72 sm:h-80 bg-orange-200/50 rounded-full blur-3xl pointer-events-none"
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Headlines, Copy & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-7 text-center lg:text-left space-y-5 sm:space-y-6"
            >
              {/* Top Live Ticker Badge */}
              <div className="inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-red-200/80 text-xs font-semibold text-slate-700 shadow-sm text-center">
                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping shrink-0" />
                <span className="text-red-600 font-bold uppercase tracking-wider text-[10px]">Smart Dining OS</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600 text-[11px] sm:text-xs">100% Contactless</span>
              </div>

              {/* Headline */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight sm:leading-[1.12] break-words">
                Skip the Mess Queues.
                <br className="hidden sm:block" />
                Smart Hostel Dining,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-600 to-orange-500">
                  Made Effortless.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Say goodbye to paper tokens and long rush-hour lines. Campus Corner empowers students with instant QR meal passes, flexible UPI subscriptions, live daily menus, and real-time kitchen intelligence.
              </p>

              {/* CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <Link
                  to="/register"
                  className="btn-primary flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base rounded-2xl shadow-xl shadow-red-600/30 hover:shadow-red-600/40 transform hover:-translate-y-0.5 transition-all"
                >
                  <span>Create Student Account</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>

                <a
                  href="#preview"
                  className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-white text-slate-700 font-bold text-sm sm:text-base border border-slate-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600 shadow-sm transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                  <span>Try Role Sandbox</span>
                </a>

                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 rounded-2xl bg-slate-900 text-white font-bold text-sm sm:text-base hover:bg-slate-800 shadow-sm transition-all active:scale-95"
                >
                  Sign In
                </Link>
              </div>

              {/* Trust Points */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> 0.38s Scan Latency
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> UPI & Razorpay
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Zero Extra Hardware
                </span>
              </div>
            </motion.div>

            {/* Right Column: Interactive Live Pass Simulator */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="lg:col-span-5 w-full"
            >
              <HeroLivePass />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          IMPACT METRICS STRIP
      ══════════════════════════════════════════════════════════ */}
      <section className="py-8 sm:py-12 bg-white border-y border-slate-100 relative z-10 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-center">
            {[
              { number: '50,000+', label: 'Meals Verified', sub: 'Contactless QR passes', color: 'text-red-600' },
              { number: '< 0.4s', label: 'QR Scan Speed', sub: 'Zero counter queues', color: 'text-orange-500' },
              { number: '-35%', label: 'Food Wastage', sub: 'Predictive analytics', color: 'text-emerald-600' },
              { number: '100%', label: 'Paperless', sub: 'Zero token slips', color: 'text-indigo-600' },
            ].map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 cursor-default transition-transform"
              >
                <div className={`text-xl sm:text-3xl lg:text-4xl font-black tracking-tight ${m.color}`}>{m.number}</div>
                <div className="text-xs sm:text-sm font-bold text-slate-800">{m.label}</div>
                <p className="text-[10px] sm:text-xs text-slate-400 hidden sm:block">{m.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          INTERACTIVE ROLE SIMULATOR (LIVE SANDBOX)
      ══════════════════════════════════════════════════════════ */}
      <section id="preview" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-red-500" /> Interactive Sandbox
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Test Every Role in Real Time
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500">
              Switch between Student, Mess Staff, and Admin views — experience the whole ecosystem instantly.
            </p>
          </div>

          <RoleSimulator />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FEATURE BENTO GRID WITH INTERACTIVE CARDS
      ══════════════════════════════════════════════════════════ */}
      <section id="features" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-200">
              <Layers className="w-3.5 h-3.5 text-red-500" /> Platform Pillars
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Built for Modern Campus & Hostel Operations
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500">
              One unified platform replacing coupons, queues, cash, and spreadsheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            
            {/* Bento 1: QR Verification (Span 2) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="md:col-span-2 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-white border border-slate-200 hover:border-red-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-red-600 group-hover:text-white transition-colors shadow-sm">
                  <QrCode className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-2xl font-bold text-slate-900">Sub-Second QR Meal Verification</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed max-w-lg">
                  Students generate session-locked, encrypted QR passes. Mess staff scan via any phone or tablet — instant audio-visual confirmation in under 0.4 seconds. Duplicate meal detection fires automatically.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-semibold text-slate-600">
                {['Double-swipe detection', 'Student code fallback', 'Offline-resilient sync'].map((f) => (
                  <span key={f} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-red-500 shrink-0" /> {f}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Bento 2: Payments */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-sm">
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Automated UPI Payments</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
                  Razorpay handles UPI, GPay, cards & NetBanking. Subscriptions activate immediately with zero cash handling and downloadable PDF receipts.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Instant PDF invoices</span>
                <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold text-[10px]">256-Bit SSL</span>
              </div>
            </motion.div>

            {/* Bento 3: Interactive Polls Widget */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                    <Vote className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">Interactive</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Student Food Polls</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                  Vote on Sunday specials in real time:
                </p>

                {/* Interactive Mini Poll */}
                <div className="mt-3.5 space-y-2">
                  <button
                    onClick={() => handleVotePoll('A')}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition-all relative overflow-hidden ${
                      pollVoted === 'A' ? 'border-indigo-500 bg-indigo-50/50 text-indigo-900' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center relative z-10">
                      <span className="truncate mr-2">Masala Dosa & Chai</span>
                      <span className="font-mono text-[11px] font-bold">{pollVotes.A}%</span>
                    </div>
                    <div
                      className="absolute left-0 top-0 bottom-0 bg-indigo-200/50 transition-all duration-500"
                      style={{ width: `${pollVotes.A}%` }}
                    />
                  </button>

                  <button
                    onClick={() => handleVotePoll('B')}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold transition-all relative overflow-hidden ${
                      pollVoted === 'B' ? 'border-indigo-500 bg-indigo-50/50 text-indigo-900' : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center relative z-10">
                      <span className="truncate mr-2">Chole Bhature & Lassi</span>
                      <span className="font-mono text-[11px] font-bold">{pollVotes.B}%</span>
                    </div>
                    <div
                      className="absolute left-0 top-0 bottom-0 bg-indigo-200/50 transition-all duration-500"
                      style={{ width: `${pollVotes.B}%` }}
                    />
                  </button>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-400 flex items-center justify-between">
                <span>Click option to vote</span>
                <span className="text-indigo-600 font-bold">142 votes tallied</span>
              </div>
            </motion.div>

            {/* Bento 4: Interactive Coupons Widget */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-white border border-slate-200 hover:border-amber-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-amber-500 group-hover:text-white transition-colors shadow-sm">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Promotional Coupons</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                  Admins generate semester promo discounts with usage limits:
                </p>

                {/* Interactive Coupon Pill */}
                <div className="mt-3.5 p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-dashed border-amber-300 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold uppercase text-amber-600 block">Early Bird Promo</span>
                    <span className="text-sm font-mono font-extrabold text-slate-900 truncate">CAMPUS20</span>
                  </div>
                  <button
                    onClick={handleCopyCoupon}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1 shadow-sm transition-all active:scale-95 shrink-0"
                  >
                    {copiedCoupon ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCoupon ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-amber-600 font-semibold">
                Per-student limit enforcement ✓
              </div>
            </motion.div>

            {/* Bento 5: Helpdesk Tickets */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-white border border-slate-200 hover:border-rose-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-rose-600 group-hover:text-white transition-colors shadow-sm">
                  <Ticket className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Grievance Helpdesk</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
                  Threaded support tickets for meal hygiene, quality, or payments. Wardens resolve complaints with full audit logs and instant student notifications.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-rose-600 font-semibold">&lt; 24h SLA resolution</div>
            </motion.div>

            {/* Bento 6: Kitchen Intelligence (Span 2) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="md:col-span-2 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-slate-100 text-red-600 border border-slate-200 flex items-center justify-center mb-4 sm:mb-5 shadow-sm">
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-2xl font-bold text-slate-900">Kitchen Analytics & Food Waste Elimination</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed max-w-lg">
                  Real-time head-count forecasts tell the cooking staff exactly how much food to prepare — reducing over-cooking by up to 35% and saving significant hostel budget monthly.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3 sm:gap-6 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5 text-emerald-600"><TrendingDown className="w-4 h-4 shrink-0" /> 35% Avg Waste Cut</span>
                <span className="flex items-center gap-1.5 text-red-600"><Clock className="w-4 h-4 shrink-0" /> Live Session Tracking</span>
                <span className="flex items-center gap-1.5 text-indigo-600"><ShieldCheck className="w-4 h-4 shrink-0" /> Full Audit Logs</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          INTERACTIVE SAVINGS & ROI CALCULATOR SECTION
      ══════════════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-20 bg-slate-50 relative w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CampusSavingsCalculator />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          HOW IT WORKS (3 STEPS)
      ══════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-12 sm:py-20 bg-white w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-200">
              <Zap className="w-3.5 h-3.5 text-red-500" /> 3 Steps
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              How Campus Corner Works
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500">
              From plan selection to fresh hot meals — in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 relative">
            <div className="hidden md:block absolute top-10 left-[16.5%] right-[16.5%] h-0.5 bg-gradient-to-r from-red-200 via-orange-200 to-indigo-200" />

            {[
              {
                step: '1',
                badge: 'bg-red-600 text-white shadow-md shadow-red-600/30',
                accent: 'border-red-200 hover:border-red-300',
                title: 'Sign Up & Choose Plan',
                desc: 'Create your account and select your preferred hostel meal package with instant UPI checkout.',
              },
              {
                step: '2',
                badge: 'bg-orange-500 text-white shadow-md shadow-orange-500/30',
                accent: 'border-orange-200 hover:border-orange-300',
                title: 'Get Live QR Meal Pass',
                desc: 'Open your student dashboard to view today\'s menu and your live, session-specific encrypted QR code.',
              },
              {
                step: '3',
                badge: 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30',
                accent: 'border-indigo-200 hover:border-indigo-300',
                title: 'Flash QR & Enjoy Dining',
                desc: 'Show your screen at the mess counter. Staff scanner verifies in 0.4 seconds with a green chime. Zero queues!',
              },
            ].map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className={`relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border ${s.accent} shadow-sm hover:shadow-xl transition-all duration-300`}
              >
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${s.badge} font-black text-lg sm:text-xl flex items-center justify-center mb-4 sm:mb-5`}>
                  {s.step}
                </div>
                <h3 className="text-base sm:text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          CTA BAND
      ══════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-red-600 via-red-600 to-rose-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIvPjwvc3ZnPg==')] opacity-60 pointer-events-none" />
        <div className="absolute -top-20 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <img src="/images/campus-corner-mascot.png" alt="" className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-white/20 p-2 border border-white/30" />
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Ready to Upgrade Your Campus Dining?
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-red-100 max-w-xl mx-auto">
            Join hundreds of students and hostel administrators experiencing frictionless, automated, zero-waste dining.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/register"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white text-red-600 hover:bg-red-50 font-bold text-sm sm:text-base shadow-xl transition-all active:scale-95"
            >
              <span>Create Student Account</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base border border-white/30 transition-all active:scale-95"
            >
              Staff & Admin Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FOOTER WITH SCROLL-TO-TOP LOGO
      ══════════════════════════════════════════════════════════ */}
      <footer className="bg-[#0B0F17] relative border-t border-red-500/20 text-slate-300 py-12 sm:py-16 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8 mb-10 sm:mb-12">

            {/* Brand */}
            <div className="sm:col-span-1 lg:col-span-2 space-y-4">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.location.hash) {
                    window.history.pushState(null, '', '/');
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-3 group cursor-pointer w-fit"
                title="Campus Corner - Back to Top"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 p-1.5 shadow-md shadow-red-600/25 flex items-center justify-center transition-transform group-hover:scale-105">
                  <img src="/images/campus-corner-mascot.png" alt="Campus Corner" className="w-full h-full object-contain" />
                </div>
                <div>
                  <span className="font-extrabold text-white text-xl tracking-tight block group-hover:text-red-400 transition-colors">Campus Corner</span>
                  <span className="text-[10px] font-semibold text-red-400 uppercase tracking-wider">Campus Dining OS</span>
                </div>
              </a>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                The all-in-one dining operating system for hostels and residential campuses. Zero paper tokens, zero waste, 100% digital meal management.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-[11px] text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                All systems operational • v1.0 Production
              </div>
            </div>

            {/* Portals */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">Portals</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Student Portal', to: '/login' },
                  { label: 'Staff Scanner', to: '/login' },
                  { label: 'Admin Workspace', to: '/login' },
                  { label: 'Register Account', to: '/register' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="text-xs sm:text-sm text-slate-400 hover:text-red-400 transition-colors inline-block">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-400">Platform</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'QR Meal Access', href: '#features' },
                  { label: 'Live Interactive Sandbox', href: '#preview' },
                  { label: 'Savings Calculator', href: '#how-it-works' },
                  { label: 'How It Works', href: '#how-it-works' },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-xs sm:text-sm text-slate-400 hover:text-red-400 transition-colors inline-block">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© 2026 Campus Corner Technologies. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with precision for <span className="text-red-400 font-medium">Campus & Hostel Dining</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30 flex items-center justify-center transition-colors cursor-pointer"
        title="Back to Top"
        aria-label="Back to Top"
      >
        <ChevronUp className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
