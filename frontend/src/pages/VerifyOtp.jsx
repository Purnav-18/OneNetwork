import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wifi, AlertCircle, RefreshCw } from 'lucide-react';

const VerifyOtp = () => {
  const { verifyOtp, resendOtp, error } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve recipient from redirect state, fall back to check local storage
  const [recipient, setRecipient] = useState(() => {
    return location.state?.recipient || localStorage.getItem('otp_recipient') || '';
  });

  const [otpCode, setOtpCode] = useState('');
  const [timer, setTimer] = useState(60); // 60 seconds timer
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState('');

  useEffect(() => {
    if (recipient) {
      localStorage.setItem('otp_recipient', recipient);
    } else {
      setFormError('No verification recipient specified. Please go back.');
    }
  }, [recipient]);

  // Handle ticking timer
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setResendSuccess('');
    setLoading(true);

    if (!otpCode || !/^\d{6}$/.test(otpCode)) {
      setFormError('Please enter a valid 6-digit OTP code');
      setLoading(false);
      return;
    }

    try {
      const user = await verifyOtp(recipient, otpCode);
      if (user) {
        localStorage.removeItem('otp_recipient');
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setFormError('');
    setResendSuccess('');
    setResendLoading(true);

    try {
      const res = await resendOtp(recipient);
      if (res.success) {
        setResendSuccess('A new OTP has been sent successfully.');
        setTimer(60); // Reset timer
      }
    } catch (err) {
      setFormError(err.response?.data?.error || 'Failed to resend OTP');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F0C20] flex items-center justify-center px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="glow-bg-purple top-[-100px] left-[-100px]"></div>
      <div className="glow-bg-blue bottom-[-150px] right-[-150px]"></div>

      <div className="w-full max-w-md glass p-8 rounded-3xl z-10 border border-brand-border/60">
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="bg-brand-accent p-1.5 rounded text-white">
              <Wifi size={18} />
            </div>
            <span className="font-bold text-lg text-white">OneNetwork</span>
          </div>
          <h2 className="text-2xl font-bold text-white">OTP Verification</h2>
          <p className="text-xs text-brand-textMuted">
            Enter the 6-digit verification code sent to <strong className="text-brand-text">{recipient}</strong>
          </p>
        </div>

        {(formError || error) && (
          <div className="mb-6 bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-danger">
            <AlertCircle size={16} />
            <span>{formError || error}</span>
          </div>
        )}

        {resendSuccess && (
          <div className="mb-6 bg-brand-success/10 border border-brand-success/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-success">
            <span>{resendSuccess}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-brand-textMuted mb-2 text-center">Verification Code</label>
            <input 
              type="text" 
              maxLength="6"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 123456"
              className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-3 text-center text-lg font-bold tracking-[0.5em] focus:outline-none transition-colors text-white placeholder-brand-textMuted/30"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading || !recipient}
            className="w-full bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-brand-accent/10 flex items-center justify-center text-sm gap-2"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-white"></div>
            ) : 'Verify Code'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-brand-border/40 text-center text-xs text-brand-textMuted flex flex-col items-center justify-center gap-2">
          <span>Didn't receive code?</span>
          {timer > 0 ? (
            <span className="text-brand-textMuted font-medium">Resend OTP in {timer}s</span>
          ) : (
            <button 
              onClick={handleResend}
              disabled={resendLoading || !recipient}
              className="font-semibold text-brand-accent hover:underline flex items-center gap-1.5 focus:outline-none"
            >
              {resendLoading ? (
                <RefreshCw size={14} className="animate-spin" />
              ) : 'Resend Code'}
            </button>
          )}
          
          <Link to="/login" className="text-brand-textMuted hover:underline mt-4">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;
