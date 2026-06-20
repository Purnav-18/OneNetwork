import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Create default Axios instance
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Set auth token on axios header
  const setAuthHeader = (token) => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common['Authorization'];
    }
  };

  // Configure Axios Response Interceptor for Admin Bypass Fallback
  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const token = localStorage.getItem('token');
        if (token === 'mock_admin_bypass_token' && error.config) {
          const url = error.config.url || '';
          console.warn('Backend connection failed, using mock data for bypass session:', url);
          
          if (url.includes('/admin/analytics')) {
            return {
              data: {
                success: true,
                data: {
                  totalUsers: 142,
                  activeUsers: 128,
                  totalRechargesCount: 842,
                  totalRevenue: 248900,
                  networkStats: [
                    { name: 'Jio', code: 'jio', count: 412, revenue: 124300 },
                    { name: 'Airtel', code: 'airtel', count: 284, revenue: 84900 },
                    { name: 'Vi', code: 'vi', count: 112, revenue: 31200 },
                    { name: 'BSNL', code: 'bsnl', count: 34, revenue: 8500 },
                  ],
                  monthlyRevenue: [
                    { month: 'Jan 2026', revenue: 32000, count: 110 },
                    { month: 'Feb 2026', revenue: 38000, count: 130 },
                    { month: 'Mar 2026', revenue: 41000, count: 145 },
                    { month: 'Apr 2026', revenue: 44000, count: 150 },
                    { month: 'May 2026', revenue: 48000, count: 162 },
                    { month: 'Jun 2026', revenue: 45900, count: 145 },
                  ],
                },
              },
            };
          }
          if (url.includes('/admin/users')) {
            return {
              data: {
                success: true,
                data: [
                  { _id: 'bypass_u1', name: 'John Doe', mobile: '9876543210', email: 'john@example.com', isVerified: true, aadhaarVerified: true },
                  { _id: 'bypass_u2', name: 'Jane Smith', mobile: '8765432109', email: 'jane@example.com', isVerified: true, aadhaarVerified: false },
                  { _id: 'bypass_u3', name: 'Amit Kumar', mobile: '9123456780', email: 'amit@example.com', isVerified: false, aadhaarVerified: false },
                ],
              },
            };
          }
          if (url.includes('/admin/transactions')) {
            return {
              data: {
                success: true,
                data: [
                  { _id: 'bypass_tx1', paymentId: 'pay_mock_jio299', userId: { name: 'John Doe' }, mobileNumber: '9876543210', networkId: { name: 'Jio' }, amount: 299, status: 'success', createdAt: new Date() },
                  { _id: 'bypass_tx2', paymentId: 'pay_mock_airtel479', userId: { name: 'Jane Smith' }, mobileNumber: '8765432109', networkId: { name: 'Airtel' }, amount: 479, status: 'success', createdAt: new Date() },
                  { _id: 'bypass_tx3', paymentId: 'pay_mock_vi299', userId: { name: 'John Doe' }, mobileNumber: '9876543210', networkId: { name: 'Vi' }, amount: 299, status: 'success', createdAt: new Date(Date.now() - 86400000) },
                ],
              },
            };
          }
          if (url.includes('/profile/saved-numbers')) {
            return {
              data: {
                success: true,
                data: [
                  { _id: 'saved_n1', name: 'Mom', mobileNumber: '9876543210', networkId: { _id: 'net_jio', name: 'Jio', code: 'jio' } },
                  { _id: 'saved_n2', name: 'Work', mobileNumber: '8765432109', networkId: { _id: 'net_airtel', name: 'Airtel', code: 'airtel' } },
                ]
              }
            };
          }
          if (url.includes('/profile')) {
            return {
              data: {
                success: true,
                data: {
                  id: '660000000000000000000001',
                  name: 'Purnav Bhatt',
                  email: 'purnavbhatt@gmail.com',
                  mobile: '9999999999',
                  role: 'admin',
                  isVerified: true,
                  aadhaarVerified: true,
                },
              },
            };
          }
          if (url.includes('/networks/nearby')) {
            return {
              data: {
                success: true,
                data: [
                  { _id: 'net_jio', name: 'Jio', code: 'jio', coveragePercent: 95, status: 'active', signalStrength: 5, has4G: true, has5G: true },
                  { _id: 'net_airtel', name: 'Airtel', code: 'airtel', coveragePercent: 92, status: 'active', signalStrength: 4, has4G: true, has5G: true },
                  { _id: 'net_vi', name: 'Vi', code: 'vi', coveragePercent: 84, status: 'active', signalStrength: 3, has4G: true, has5G: false },
                  { _id: 'net_bsnl', name: 'BSNL', code: 'bsnl', coveragePercent: 78, status: 'active', signalStrength: 3, has4G: true, has5G: false },
                ]
              }
            };
          }
          if (url.includes('/networks')) {
            return {
              data: {
                success: true,
                data: [
                  { _id: 'net_jio', name: 'Jio', code: 'jio', coveragePercent: 95, status: 'active', signalStrength: 5, has4G: true, has5G: true },
                  { _id: 'net_airtel', name: 'Airtel', code: 'airtel', coveragePercent: 92, status: 'active', signalStrength: 4, has4G: true, has5G: true },
                  { _id: 'net_vi', name: 'Vi', code: 'vi', coveragePercent: 84, status: 'active', signalStrength: 3, has4G: true, has5G: false },
                  { _id: 'net_bsnl', name: 'BSNL', code: 'bsnl', coveragePercent: 78, status: 'active', signalStrength: 3, has4G: true, has5G: false },
                ]
              }
            };
          }
          if (url.includes('/plans')) {
            const params = new URLSearchParams(url.split('?')[1] || '');
            const networkCode = params.get('network') || 'jio';
            const category = params.get('category') || 'popular';

            const jioPlans = [
              { _id: 'plan_j1', name: 'Jio Popular Value', price: 189, validityDays: 28, dataLimit: '2GB Total', talktime: 'Unlimited', sms: '300 SMS', category: 'popular', benefits: ['JioTV', 'JioCinema (Basic)', 'JioCloud'] },
              { _id: 'plan_j2', name: 'Jio Daily Standard', price: 239, validityDays: 22, dataLimit: '1.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['JioTV', 'JioCinema', 'JioCloud'] },
              { _id: 'plan_j3', name: 'Jio Daily Premium', price: 299, validityDays: 28, dataLimit: '1.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['JioTV', 'JioCinema', 'JioCloud'] },
              { _id: 'plan_j4', name: 'Jio True 5G Starter', price: 349, validityDays: 28, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['Unlimited 5G Data Included', 'JioCinema Premium', 'JioTV'] },
              { _id: 'plan_j5', name: 'Jio True 5G Mega', price: 399, validityDays: 28, dataLimit: '2.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['Unlimited 5G Data Included', 'JioCinema Premium', 'JioTV'] },
              { _id: 'plan_j6', name: 'Jio Daily Heavy', price: 449, validityDays: 28, dataLimit: '3GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['Unlimited 5G Data Included', 'JioTV', 'JioCinema'] },
              { _id: 'plan_j7', name: 'Jio Quarterly Value', price: 666, validityDays: 84, dataLimit: '1.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['JioTV', 'JioCinema', 'JioCloud'] },
              { _id: 'plan_j8', name: 'Jio Quarterly Standard', price: 719, validityDays: 84, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['JioTV', 'JioCinema', 'JioCloud'] },
              { _id: 'plan_j9', name: 'Jio Quarterly Premium', price: 749, validityDays: 90, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['JioTV', 'JioCinema', 'JioCloud'] },
              { _id: 'plan_j10', name: 'Jio Super Saver Quarterly', price: 859, validityDays: 84, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['Unlimited 5G Data Included', 'JioCinema Premium', 'JioTV'] },
              { _id: 'plan_j11', name: 'Jio Amazon Prime Pass', price: 1029, validityDays: 84, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'ott', benefits: ['Prime Video Mobile Edition', 'Unlimited 5G Data'] },
              { _id: 'plan_j12', name: 'Jio Netflix Bundle', price: 1299, validityDays: 84, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'ott', benefits: ['Netflix Basic Included', 'Unlimited 5G Data', 'JioCinema'] },
              { _id: 'plan_j13', name: 'Jio Netflix Premium Pack', price: 1799, validityDays: 84, dataLimit: '3GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'ott', benefits: ['Netflix Mobile Included', 'Unlimited 5G Data', 'JioCloud'] },
              { _id: 'plan_j14', name: 'Jio Annual True 5G', price: 3599, validityDays: 365, dataLimit: '2.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['Unlimited 5G Data', '18 Months Google Gemini Pro Access', 'JioTV'] },
              { _id: 'plan_j15', name: 'Jio Booster 19', price: 19, validityDays: 1, dataLimit: '1GB', talktime: 'None', sms: 'None', category: 'data', benefits: ['Data add-on', 'Valid until active plan expires'] },
              { _id: 'plan_j16', name: 'Jio Booster 29', price: 29, validityDays: 1, dataLimit: '2GB', talktime: 'None', sms: 'None', category: 'data', benefits: ['Data add-on', 'Valid until active plan expires'] },
              { _id: 'plan_j17', name: 'Jio Booster 77', price: 77, validityDays: 5, dataLimit: '3GB', talktime: 'None', sms: 'None', category: 'data', benefits: ['High Speed Data Voucher'] },
              { _id: 'plan_j18', name: 'Jio Booster 149', price: 149, validityDays: 30, dataLimit: '10GB Total', talktime: 'None', sms: 'None', category: 'data', benefits: ['Standalone Data Pack'] },
              { _id: 'plan_j19', name: 'Jio Roam SAARC', price: 895, validityDays: 28, dataLimit: '6GB Total', talktime: '100 Mins Outgoing', sms: '100 SMS', category: 'roaming', benefits: ['Valid in SAARC countries', 'Free Incoming Calls'] },
              { _id: 'plan_j20', name: 'Jio Global World Pass', price: 2899, validityDays: 10, dataLimit: '5GB Total', talktime: '100 Mins', sms: '100 SMS', category: 'roaming', benefits: ['Valid in 150+ countries', 'Emergency support'] }
            ];

            const airtelPlans = [
              { _id: 'plan_a1', name: 'Airtel Smart Value', price: 199, validityDays: 28, dataLimit: '2GB Total', talktime: 'Unlimited', sms: '300 SMS', category: 'popular', benefits: ['Free Hellotunes', 'Wynk Music Free'] },
              { _id: 'plan_a2', name: 'Airtel Daily Standard', price: 299, validityDays: 28, dataLimit: '1.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['Apollo 24|7 Circle', 'Free Hellotunes', 'Wynk Music'] },
              { _id: 'plan_a3', name: 'Airtel Truly Unlimited 5G', price: 349, validityDays: 28, dataLimit: '1.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['Unlimited 5G Data Included', 'Wynk Music', 'Apollo Circle'] },
              { _id: 'plan_a4', name: 'Airtel Daily Premium 5G', price: 379, validityDays: 28, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['Unlimited 5G Data Included', 'Wynk Music', 'Apollo Circle'] },
              { _id: 'plan_a5', name: 'Airtel Daily Super 5G', price: 409, validityDays: 28, dataLimit: '2.5GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'unlimited', benefits: ['Unlimited 5G Data Included', 'Wynk Music', 'Apollo Circle'] },
              { _id: 'plan_a6', name: 'Airtel Amazon Prime Pass', price: 699, validityDays: 56, dataLimit: '3GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'ott', benefits: ['56 Days Amazon Prime Membership', 'Airtel Xstream Play', 'Wynk Music'] },
              { _id: 'plan_a7', name: 'Airtel Disney+ Hotstar Pack', price: 839, validityDays: 84, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['3 Months Disney+ Hotstar Mobile', 'Unlimited 5G Data', 'Wynk Music'] },
              { _id: 'plan_a8', name: 'Airtel Prime Premium Pack', price: 979, validityDays: 84, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'ott', benefits: ['84 Days Amazon Prime Membership', 'Airtel Xstream Play', 'Wynk Music'] },
              { _id: 'plan_a9', name: 'Airtel Annual 5G', price: 3599, validityDays: 365, dataLimit: '2GB/Day', talktime: 'Unlimited', sms: '100 SMS/Day', category: 'popular', benefits: ['Unlimited 5G Data', 'Apollo 24|7 Circle', 'Wynk Music Free'] },
              { _id: 'plan_a10', name: 'Airtel Booster 19', price: 19, validityDays: 1, dataLimit: '1GB', talktime: 'None', sms: 'None', category: 'data', benefits: ['Data add-on', 'Valid until current plan expires'] },
              { _id: 'plan_a11', name: 'Airtel Booster 29', price: 29, validityDays: 1, dataLimit: '2GB', talktime: 'None', sms: 'None', category: 'data', benefits: ['Data add-on', 'Valid until current plan expires'] },
              { _id: 'plan_a12', name: 'Airtel Booster 65', price: 65, validityDays: 1, dataLimit: '4GB', talktime: 'None', sms: 'None', category: 'data', benefits: ['High Speed Data Voucher'] },
              { _id: 'plan_a13', name: 'Airtel Xstream Pack', price: 148, validityDays: 30, dataLimit: '15GB Total', talktime: 'None', sms: 'None', category: 'data', benefits: ['28 Days Xstream Play Access (20+ OTTs)'] },
              { _id: 'plan_a14', name: 'Airtel World Pass Lite', price: 649, validityDays: 1, dataLimit: '500MB', talktime: '100 Mins', sms: '10 SMS', category: 'roaming', benefits: ['Valid in 150+ countries', 'Emergency support'] },
              { _id: 'plan_a15', name: 'Airtel World Pass Pro', price: 2999, validityDays: 10, dataLimit: '5GB Total', talktime: '100 Mins/Day', sms: '100 SMS', category: 'roaming', benefits: ['Global Roaming Pack'] }
            ];

            const activePlans = networkCode === 'airtel' ? airtelPlans : jioPlans;
            const filteredPlans = activePlans.filter(p => p.category === category);

            return {
              data: {
                success: true,
                data: filteredPlans
              }
            };
          }
          if (url.includes('/recharges/initiate')) {
            return {
              data: {
                success: true,
                gateway: 'mock',
                paymentId: 'pay_mock_' + Math.random().toString(36).substring(2, 10),
                message: 'Checkout session created. Complete payment via mock screen.'
              }
            };
          }
          if (url.includes('/recharges/verify')) {
            return {
              data: {
                success: true,
                data: {
                  _id: 'bypass_verified_tx',
                  mobileNumber: '9999999999',
                  amount: 299,
                  paymentGateway: 'mock',
                  paymentId: 'pay_mock_verified',
                  status: 'success',
                  createdAt: new Date()
                }
              }
            };
          }
        }
        return Promise.reject(error);
      }
    );
    return () => api.interceptors.response.eject(interceptor);
  }, []);

  // Load current user if token exists
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        if (token === 'mock_admin_bypass_token') {
          setUser({
            id: '660000000000000000000001',
            name: 'Purnav Bhatt',
            email: 'purnavbhatt@gmail.com',
            mobile: '9999999999',
            role: 'admin',
            isVerified: true,
            aadhaarVerified: true,
          });
          setLoading(false);
          return;
        }
        setAuthHeader(token);
        try {
          const res = await api.get('/profile');
          if (res.data.success) {
            setUser(res.data.data);
          } else {
            localStorage.removeItem('token');
            setUser(null);
          }
        } catch (err) {
          console.error('Failed to load user', err.message);
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  // Register
  const register = async (name, email, mobile, password) => {
    setError(null);
    try {
      const res = await api.post('/auth/register', { name, email, mobile, password });
      return res.data; // contains details to redirect to OTP screen
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
      throw err;
    }
  };

  // Login
  const login = async (emailOrMobile, password) => {
    setError(null);
    
    // Hardcoded Admin Credentials Bypass
    if (emailOrMobile === 'purnavbhatt@gmail.com' && password === '123456') {
      const bypassUser = {
        id: '660000000000000000000001',
        name: 'Purnav Bhatt',
        email: 'purnavbhatt@gmail.com',
        mobile: '9999999999',
        role: 'admin',
        isVerified: true,
        aadhaarVerified: true,
      };
      localStorage.setItem('token', 'mock_admin_bypass_token');
      setUser(bypassUser);
      return bypassUser;
    }

    try {
      const res = await api.post('/auth/login', { emailOrMobile, password });
      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        setAuthHeader(res.data.token);
        setUser(res.data.user);
        return res.data.user;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials');
      throw err;
    }
  };

  // Verify OTP
  const verifyOtp = async (recipient, otpCode) => {
    setError(null);
    try {
      const res = await api.post('/auth/verify-otp', { recipient, otpCode });
      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        setAuthHeader(res.data.token);
        setUser(res.data.user);
        return res.data.user;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'OTP verification failed');
      throw err;
    }
  };

  // Resend OTP
  const resendOtp = async (recipient) => {
    setError(null);
    try {
      const res = await api.post('/auth/resend-otp', { recipient });
      return res.data;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to resend OTP');
      throw err;
    }
  };

  // Verify Aadhaar
  const verifyAadhaar = async (aadhaarNumber) => {
    setError(null);
    try {
      const res = await api.post('/auth/aadhaar', { aadhaarNumber });
      if (res.data.success) {
        // Update local user state
        setUser((prev) => ({ ...prev, aadhaarVerified: true }));
        return res.data;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Aadhaar verification failed');
      throw err;
    }
  };

  // Logout
  const logout = async () => {
    const token = localStorage.getItem('token');
    if (token !== 'mock_admin_bypass_token') {
      try {
        await api.post('/auth/logout');
      } catch (err) {
        console.error('Logout error on backend:', err.message);
      }
    }
    localStorage.removeItem('token');
    setAuthHeader(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        verifyOtp,
        resendOtp,
        verifyAadhaar,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
