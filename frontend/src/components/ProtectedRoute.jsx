import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#0F0C20]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-brand-accent border-brand-border"></div>
          <p className="text-sm font-medium text-brand-textMuted">Verifying session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login but keep current location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user is registered but not verified (OTP check pending), redirect to OTP verify
  // EXCEPT when already on the OTP verify screen
  if (!user.isVerified && location.pathname !== '/verify-otp') {
    return <Navigate to="/verify-otp" replace />;
  }

  return children;
};

export default ProtectedRoute;
