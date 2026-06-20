import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  CreditCard, 
  ShieldCheck, 
  Settings, 
  LogOut, 
  Wifi, 
  Bell 
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Instant Recharge', path: '/recharge', icon: CreditCard },
  ];

  // If user is admin, append Admin portal link
  if (user && user.role === 'admin') {
    menuItems.push({ name: 'Admin Portal', path: '/admin', icon: Settings });
  }

  return (
    <div className="w-64 bg-brand-card/90 border-r border-brand-border/60 flex flex-col justify-between p-6 h-screen sticky top-0">
      <div className="space-y-8">
        {/* Brand logo */}
        <Link to="/" className="flex items-center gap-2 px-2">
          <div className="bg-brand-accent p-1.5 rounded text-white">
            <Wifi size={18} />
          </div>
          <span className="font-bold text-lg text-white">OneNetwork</span>
        </Link>

        {/* User Card */}
        <div className="p-4 rounded-2xl bg-[#0F0C20]/60 border border-brand-border flex flex-col gap-2 items-center text-center">
          <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center font-bold text-lg text-brand-accent border border-brand-accent/30 uppercase">
            {user?.name?.slice(0, 2) || 'ON'}
          </div>
          <div>
            <span className="font-semibold text-sm text-white block truncate max-w-[160px]">{user?.name}</span>
            <div className="flex gap-1 items-center justify-center mt-1">
              {user?.aadhaarVerified ? (
                <span className="text-[10px] px-2 py-0.5 bg-brand-success/15 text-brand-success rounded-full font-bold flex items-center gap-0.5">
                  <ShieldCheck size={10} /> Verified
                </span>
              ) : (
                <Link to="/verify-aadhaar" className="text-[10px] px-2 py-0.5 bg-brand-warning/15 text-brand-warning rounded-full font-bold hover:underline">
                  Unverified
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={idx}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-accent text-white shadow-md shadow-brand-accent/25'
                    : 'text-brand-textMuted hover:text-white hover:bg-brand-border/30'
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout button */}
      <div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-brand-danger hover:bg-brand-danger/10 transition-all border border-transparent hover:border-brand-danger/20"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
