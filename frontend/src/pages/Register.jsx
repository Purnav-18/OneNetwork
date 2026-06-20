import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wifi, AlertCircle } from 'lucide-react';

const Register = () => {
  const { register, error } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setLoading(true);

    // Validation checks
    if (!name || !email || !mobile || !password || !confirmPassword) {
      setFormError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      setFormError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setFormError('Mobile number must be exactly 10 digits');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const res = await register(name, email, mobile, password);
      if (res.success) {
        // Redirect to OTP page and pass email/mobile to read from there
        navigate('/verify-otp', { state: { recipient: email } });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F0C20] flex items-center justify-center px-6 py-12 overflow-hidden">
      {/* Background Orbs */}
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
          <h2 className="text-2xl font-bold text-white">Get Started</h2>
          <p className="text-xs text-brand-textMuted">Register your account in a few simple steps</p>
        </div>

        {(formError || error) && (
          <div className="mb-6 bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-danger">
            <AlertCircle size={16} />
            <span>{formError || error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brand-textMuted mb-2">Full Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-textMuted mb-2">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-textMuted mb-2">Mobile Number</label>
              <input 
                type="tel" 
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit number"
                className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-textMuted mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-textMuted mb-2">Confirm Password</label>
            <input 
              type="password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-brand-accent/10 flex items-center justify-center text-sm gap-2"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-white"></div>
            ) : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-brand-border/40 text-center text-xs text-brand-textMuted">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-accent hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
