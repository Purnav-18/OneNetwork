import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wifi, Eye, EyeOff, AlertCircle } from 'lucide-react';

const Login = () => {
  const { login, error } = useAuth();
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setLoading(true);

    if (!emailOrMobile || !password) {
      setFormError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const user = await login(emailOrMobile, password);
      if (user) {
        if (!user.isVerified) {
          navigate('/verify-otp', { state: { recipient: user.email || user.mobile } });
        } else {
          navigate(redirectPath);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F0C20] flex items-center justify-center px-6 overflow-hidden">
      {/* Background orbs */}
      <div className="glow-bg-purple top-[-100px] left-[-100px]"></div>
      <div className="glow-bg-blue bottom-[-150px] right-[-150px]"></div>

      <div className="w-full max-w-md glass p-8 rounded-3xl z-10 border border-brand-border/60">
        <div className="text-center mb-8 space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <div className="bg-brand-accent p-1.5 rounded text-white">
              <Wifi size={18} />
            </div>
            <span className="font-bold text-lg text-white">OneNetwork</span>
          </Link>
          <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
          <p className="text-xs text-brand-textMuted">Sign in to manage and recharge your connections</p>
        </div>

        {(formError || error) && (
          <div className="mb-6 bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-danger">
            <AlertCircle size={16} />
            <span>{formError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brand-textMuted mb-2">Email Address or Mobile Number</label>
            <input 
              type="text" 
              value={emailOrMobile}
              onChange={(e) => setEmailOrMobile(e.target.value)}
              placeholder="e.g. user@domain.com or 9876543210"
              className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-brand-textMuted">Password</label>
              <Link to="/forgot-password" className="text-xs font-medium text-brand-accent hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-textMuted hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="remember" 
              className="rounded bg-[#161233] border-brand-border text-brand-accent focus:ring-0 cursor-pointer"
            />
            <label htmlFor="remember" className="text-xs font-medium text-brand-textMuted ml-2 cursor-pointer select-none">
              Remember me
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-brand-accent/10 flex items-center justify-center text-sm gap-2"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-white"></div>
            ) : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-brand-border/40 text-center text-xs text-brand-textMuted">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-brand-accent hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
