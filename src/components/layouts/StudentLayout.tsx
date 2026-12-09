import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, User, CreditCard, Vote, LifeBuoy } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';
import Logo from '../ui/Logo';
import ProfileCard from '../ui/ProfileCard';
import NotificationBell from '../ui/NotificationBell';

const navItems = [
  { to: '/student/dashboard', icon: Home, label: 'Home' },
  { to: '/student/profile', icon: User, label: 'Profile' },
  { to: '/student/subscription', icon: CreditCard, label: 'Subscription' },
  { to: '/student/polls', icon: Vote, label: 'Polls' },
  { to: '/student/tickets', icon: LifeBuoy, label: 'Support' },
];

const mobileBottomNavItems = [
  { to: '/student/dashboard', icon: Home, label: 'Home' },
  { to: '/student/subscription', icon: CreditCard, label: 'Subscription' },
  { to: '/student/polls', icon: Vote, label: 'Polls' },
  { to: '/student/tickets', icon: LifeBuoy, label: 'Support' },
];

function useActivePage() {
  const location = useLocation();
  const sorted = [...navItems].sort((a, b) => b.to.length - a.to.length);
  const match = sorted.find(item => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`));
  return match?.label ?? 'Home';
}

const today = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

export default function StudentLayout() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const activePage = useActivePage();

  async function handleSignOut() {
    await signOut();
    toast.success('Signed out successfully');
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar — hidden on mobile since bottom nav bar is used */}
      <aside className="hidden lg:flex fixed top-0 left-0 h-full w-[260px] bg-white border-r border-gray-100 z-30 flex-col">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
          <Logo subtitle="Student Portal" size={56} to="/student/dashboard" />
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => (isActive ? 'sidebar-link-active' : 'sidebar-link')}
            >
              <Icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <ProfileCard name={profile?.full_name} email={profile?.email} onSignOut={handleSignOut} />
      </aside>

      <div className="flex-1 lg:ml-[260px] flex flex-col min-h-screen">
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-gray-100 h-14 sm:h-16 px-3 sm:px-4 md:px-6 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="lg:hidden flex-shrink-0">
              <Logo wordmark={false} size={32} to="/student/dashboard" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-gray-400 hidden sm:block">Student / {activePage}</p>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">{activePage}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <NotificationBell onClick={() => toast.info('No new notifications')} />

            <span className="hidden lg:block text-xs text-gray-400 whitespace-nowrap pl-2">{today}</span>

            <NavLink
              to="/student/profile"
              className="flex items-center gap-2 pl-2 border-l border-gray-100 hover:opacity-80 transition-opacity"
              title="View Profile"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 avatar-gradient rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold text-xs">{profile?.full_name?.charAt(0) ?? 'S'}</span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700 truncate max-w-[100px] sm:max-w-[140px] hidden xs:block">
                {profile?.full_name?.split(' ')[0] ?? 'Student'}
              </span>
            </NavLink>
          </div>
        </header>

        <main className="flex-1 p-3.5 sm:p-4 md:p-6 pb-24 lg:pb-6 animate-fade-in">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (Home, Subscription, Polls, Support) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 px-4 py-1.5 shadow-lg shadow-slate-900/10 flex items-center justify-around">
        {mobileBottomNavItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 px-3 rounded-xl text-[11px] font-semibold transition-all duration-150 ${
                isActive
                  ? 'text-red-600 font-bold scale-105'
                  : 'text-slate-500 hover:text-slate-800'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`p-1 rounded-lg transition-colors ${isActive ? 'bg-red-50' : ''}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="mt-0.5 tracking-tight">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
