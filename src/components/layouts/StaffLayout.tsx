import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { QrCode, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';
import Logo from '../ui/Logo';
import ProfileCard from '../ui/ProfileCard';
import NotificationBell from '../ui/NotificationBell';

const navItems = [{ to: '/staff/scanner', icon: QrCode, label: 'Scanner' }];

const today = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

export default function StaffLayout() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    toast.success('Signed out');
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 h-full w-[260px] bg-white border-r border-gray-100 z-30 flex-col">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
          <Logo subtitle="Staff Portal" size={56} to="/staff/scanner" />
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
              <Logo wordmark={false} size={32} to="/staff/scanner" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-gray-400 hidden sm:block">Staff / Scanner</p>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">QR Scanner</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <NotificationBell onClick={() => toast.info('No new notifications')} />

            <span className="hidden lg:block text-xs text-gray-400 whitespace-nowrap pl-2">{today}</span>

            <div className="flex items-center gap-2 pl-2 border-l border-gray-100">
              <div className="w-7 h-7 sm:w-8 sm:h-8 avatar-gradient rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold text-xs">{profile?.full_name?.charAt(0) ?? 'S'}</span>
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700 truncate max-w-[100px] sm:max-w-[120px] hidden xs:block">
                {profile?.full_name?.split(' ')[0] ?? 'Staff'}
              </span>
              <button
                onClick={handleSignOut}
                className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors lg:hidden"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-3 sm:p-4 md:p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
