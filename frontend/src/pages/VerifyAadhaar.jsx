import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, AlertCircle, ArrowLeft } from 'lucide-react';

const VerifyAadhaar = () => {
  const { verifyAadhaar, error } = useAuth();
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [maskedAadhaar, setMaskedAadhaar] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    // Only accept digits, max 12
    const val = e.target.value.replace(/\D/g, '').slice(0, 12);
    setAadhaarNumber(val);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setLoading(true);

    if (!aadhaarNumber || !/^\d{12}$/.test(aadhaarNumber)) {
      setFormError('Please enter a valid 12-digit Aadhaar number');
      setLoading(false);
      return;
    }

    try {
      const res = await verifyAadhaar(aadhaarNumber);
      if (res.success) {
        setSuccess(true);
        setMaskedAadhaar(res.maskedAadhaar);
        setTimeout(() => {
          navigate('/dashboard');
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F0C20] flex items-center justify-center px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="glow-bg-purple top-[-100px] left-[-100px]"></div>
      <div className="glow-bg-blue bottom-[-150px] right-[-150px]"></div>

      <div className="w-full max-w-md glass p-8 rounded-3xl z-10 border border-brand-border/60">
        <div className="flex items-center justify-between mb-6">
          <Link to="/dashboard" className="text-brand-textMuted hover:text-white flex items-center gap-1 text-xs">
            <ArrowLeft size={14} /> Back
          </Link>
          <div className="bg-brand-accent/15 p-2 rounded-xl text-brand-accent">
            <ShieldCheck size={20} />
          </div>
        </div>

        <div className="text-center mb-8 space-y-2">
          <h2 className="text-2xl font-bold text-white">Identity Verification</h2>
          <p className="text-xs text-brand-textMuted font-medium">Verify your profile status using government-issued Aadhaar</p>
        </div>

        {success ? (
          <div className="space-y-4 text-center py-6">
            <div className="mx-auto w-12 h-12 rounded-full bg-brand-success/15 text-brand-success flex items-center justify-center">
              <ShieldCheck size={28} className="animate-bounce" />
            </div>
            <h3 className="text-lg font-bold text-brand-success">Verification Complete</h3>
            <p className="text-xs text-brand-textMuted">
              Your identity has been verified successfully.
              <br />
              Aadhaar Registered: <strong className="text-brand-text">{maskedAadhaar}</strong>
            </p>
            <p className="text-[10px] text-brand-accent animate-pulse">Redirecting to Dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {(formError || error) && (
              <div className="bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-danger">
                <AlertCircle size={16} />
                <span>{formError || error}</span>
              </div>
            )}

            <div className="bg-[#161233]/40 border border-brand-border/60 rounded-xl p-4 text-xs text-brand-textMuted space-y-2 leading-relaxed">
              <span className="font-bold text-brand-text block">Security Guarantee:</span>
              <span>
                Your Aadhaar digits are masked on user screens and encrypted using AES-256 protocols before database writes to prevent unauthorized extraction.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-textMuted mb-2">12-Digit Aadhaar Card Number</label>
              <input 
                type="text" 
                value={aadhaarNumber}
                onChange={handleInputChange}
                placeholder="0000 0000 0000"
                className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-center text-lg font-bold tracking-[0.2em] focus:outline-none transition-colors text-white placeholder-brand-textMuted/30"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading || aadhaarNumber.length !== 12}
              className="w-full bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-brand-accent/10 flex items-center justify-center text-sm gap-2"
            >
              {loading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-white"></div>
              ) : 'Submit Verification'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default VerifyAadhaar;
