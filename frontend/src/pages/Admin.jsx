import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { api } from '../context/AuthContext';
import { 
  Users, 
  DollarSign, 
  Activity, 
  RefreshCw, 
  ShieldAlert, 
  CheckCircle, 
  UserMinus, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch admin statistics
  const fetchAdminData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Analytics
      const statsRes = await api.get('/admin/analytics');
      if (statsRes.data.success) {
        setAnalytics(statsRes.data.data);
      }

      // Users list
      const usersRes = await api.get('/admin/users');
      if (usersRes.data.success) {
        setUsers(usersRes.data.data);
      }

      // Transactions
      const txRes = await api.get('/admin/transactions');
      if (txRes.data.success) {
        setTransactions(txRes.data.data);
      }
    } catch (e) {
      setErrorMsg(e.response?.data?.error || 'Failed to fetch administrative data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Suspend/Activate User account
  const handleToggleUserStatus = async (userId) => {
    setActionLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await api.put(`/admin/users/${userId}/status`);
      if (res.data.success) {
        setSuccessMsg(res.data.message);
        fetchAdminData();
      }
    } catch (e) {
      setErrorMsg(e.response?.data?.error || 'Failed to change user status');
    } finally {
      setActionLoading(false);
    }
  };

  // Delete User account
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user permanently?')) return;
    setActionLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await api.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        setSuccessMsg(res.data.message);
        fetchAdminData();
      }
    } catch (e) {
      setErrorMsg(e.response?.data?.error || 'Failed to delete user');
    } finally {
      setActionLoading(false);
    }
  };

  // Refund transaction
  const handleRefund = async (txId) => {
    if (!window.confirm('Refund this transaction back to the user account?')) return;
    setActionLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await api.post(`/admin/transactions/${txId}/refund`);
      if (res.data.success) {
        setSuccessMsg(res.data.message);
        fetchAdminData();
      }
    } catch (e) {
      setErrorMsg(e.response?.data?.error || 'Refund initiation failed');
    } finally {
      setActionLoading(false);
    }
  };

  // Color palette for charts
  const COLORS = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B'];

  return (
    <div className="flex bg-[#0F0C20] min-h-screen text-gray-100 font-sans">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="glow-bg-purple top-[-100px] right-0"></div>

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Admin Management Portal</h1>
            <p className="text-xs text-brand-textMuted mt-1">Review system analytics, manage accounts, and verify transactions</p>
          </div>
          <button 
            onClick={fetchAdminData}
            disabled={loading}
            className="bg-brand-card hover:bg-brand-border border border-brand-border px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>

        {/* Global Success / Error alert messages */}
        {errorMsg && (
          <div className="mb-6 bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-danger">
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-6 bg-brand-success/10 border border-brand-success/30 p-3 rounded-lg flex items-center gap-2.5 text-xs text-brand-success">
            <CheckCircle size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Admin Navigation Tabs */}
        <div className="flex gap-4 border-b border-brand-border/40 pb-4 mb-8">
          {[
            { id: 'analytics', label: 'Analytics Panel' },
            { id: 'users', label: 'User Management' },
            { id: 'transactions', label: 'Transactions & Refunds' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2 text-sm font-semibold transition-all relative ${
                activeTab === tab.id
                  ? 'text-brand-accent border-b-2 border-brand-accent'
                  : 'text-brand-textMuted hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-brand-accent border-brand-border"></div>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* TAB 1: ANALYTICS PANEL */}
            {activeTab === 'analytics' && analytics && (
              <div className="space-y-8">
                {/* Stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="glass p-6 rounded-3xl border border-brand-border/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Registered Accounts</span>
                      <span className="text-2xl font-black text-white block mt-1">{analytics.totalUsers}</span>
                    </div>
                    <div className="p-3 bg-brand-accent/10 rounded-2xl text-brand-accent"><Users size={24} /></div>
                  </div>

                  <div className="glass p-6 rounded-3xl border border-brand-border/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Active Users</span>
                      <span className="text-2xl font-black text-white block mt-1">{analytics.activeUsers}</span>
                    </div>
                    <div className="p-3 bg-brand-success/10 rounded-2xl text-brand-success"><Activity size={24} /></div>
                  </div>

                  <div className="glass p-6 rounded-3xl border border-brand-border/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Completed Recharges</span>
                      <span className="text-2xl font-black text-white block mt-1">{analytics.totalRechargesCount}</span>
                    </div>
                    <div className="p-3 bg-brand-purple/10 rounded-2xl text-brand-purple"><CheckCircle size={24} /></div>
                  </div>

                  <div className="glass p-6 rounded-3xl border border-brand-border/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Aggregate Revenue</span>
                      <span className="text-2xl font-black text-brand-accent block mt-1">Rs. {analytics.totalRevenue}</span>
                    </div>
                    <div className="p-3 bg-brand-accent/15 rounded-2xl text-brand-accent"><DollarSign size={24} /></div>
                  </div>
                </div>

                {/* Recharts graphs block */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Revenue Chart */}
                  <div className="glass p-6 rounded-3xl border border-brand-border/40">
                    <span className="font-bold text-sm text-white mb-6 block">Monthly Revenue Trend</span>
                    <div className="h-64 w-full">
                      {analytics.monthlyRevenue.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-xs text-brand-textMuted italic">No transaction history.</div>
                      ) : (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={analytics.monthlyRevenue} margin={{ left: -20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2A2454" opacity={0.3} />
                            <XAxis dataKey="month" stroke="#9CA3AF" fontSize={10} />
                            <YAxis stroke="#9CA3AF" fontSize={10} />
                            <Tooltip contentStyle={{ backgroundColor: '#161233', borderColor: '#2A2454' }} />
                            <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>

                  {/* Network Popularity Pie Chart */}
                  <div className="glass p-6 rounded-3xl border border-brand-border/40">
                    <span className="font-bold text-sm text-white mb-6 block">Carrier Popularity (Share of Revenue)</span>
                    <div className="h-64 w-full flex items-center justify-center">
                      {analytics.networkStats.length === 0 ? (
                        <div className="text-xs text-brand-textMuted italic">No operator data logged yet.</div>
                      ) : (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={analytics.networkStats}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="revenue"
                            >
                              {analytics.networkStats.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#161233', borderColor: '#2A2454' }} />
                            <Legend formatter={(value, entry) => <span className="text-xs text-brand-text">{entry.payload.name} (Rs.{entry.payload.revenue})</span>} />
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: USER MANAGEMENT */}
            {activeTab === 'users' && (
              <div className="glass rounded-3xl border border-brand-border/40 overflow-hidden">
                <div className="p-6 border-b border-brand-border/40">
                  <span className="font-bold text-sm text-white">Registered User List</span>
                </div>
                
                {users.length === 0 ? (
                  <div className="p-8 text-center text-xs text-brand-textMuted italic">No registered users found.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-brand-card/60 text-brand-textMuted border-b border-brand-border/40 font-semibold">
                          <th className="p-4">Name</th>
                          <th className="p-4">Mobile</th>
                          <th className="p-4">Email</th>
                          <th className="p-4 text-center">Verified</th>
                          <th className="p-4 text-center">Aadhaar</th>
                          <th className="p-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border/30">
                        {users.map((u) => (
                          <tr key={u._id} className="hover:bg-brand-card/25 transition-colors">
                            <td className="p-4 font-bold text-white">{u.name}</td>
                            <td className="p-4">{u.mobile}</td>
                            <td className="p-4">{u.email}</td>
                            <td className="p-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                                u.isVerified ? 'bg-brand-success/15 text-brand-success' : 'bg-brand-warning/15 text-brand-warning'
                              }`}>
                                {u.isVerified ? 'Verified' : 'Suspended'}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                                u.aadhaarVerified ? 'bg-brand-success/15 text-brand-success' : 'bg-brand-danger/15 text-brand-danger'
                              }`}>
                                {u.aadhaarVerified ? 'Completed' : 'Pending'}
                              </span>
                            </td>
                            <td className="p-4 flex gap-2 justify-center">
                              <button
                                onClick={() => handleToggleUserStatus(u._id)}
                                disabled={actionLoading}
                                className={`px-3 py-1.5 rounded-lg font-semibold text-[10px] border transition-colors ${
                                  u.isVerified
                                    ? 'border-brand-warning/40 text-brand-warning hover:bg-brand-warning/10'
                                    : 'border-brand-success/40 text-brand-success hover:bg-brand-success/10'
                                }`}
                              >
                                {u.isVerified ? 'Suspend' : 'Activate'}
                              </button>
                              <button
                                onClick={() => handleDeleteUser(u._id)}
                                disabled={actionLoading}
                                className="px-3 py-1.5 border border-brand-danger/40 text-brand-danger hover:bg-brand-danger/10 rounded-lg font-semibold text-[10px] transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: TRANSACTIONS & REFUNDS */}
            {activeTab === 'transactions' && (
              <div className="glass rounded-3xl border border-brand-border/40 overflow-hidden">
                <div className="p-6 border-b border-brand-border/40">
                  <span className="font-bold text-sm text-white">System Transaction Logs</span>
                </div>

                {transactions.length === 0 ? (
                  <div className="p-8 text-center text-xs text-brand-textMuted italic">No transaction records found.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-brand-card/60 text-brand-textMuted border-b border-brand-border/40 font-semibold">
                          <th className="p-4">Transaction ID</th>
                          <th className="p-4">User</th>
                          <th className="p-4">Mobile</th>
                          <th className="p-4">Operator</th>
                          <th className="p-4 text-right">Amount</th>
                          <th className="p-4 text-center">Status</th>
                          <th className="p-4 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border/30">
                        {transactions.map((tx) => (
                          <tr key={tx._id} className="hover:bg-brand-card/25 transition-colors">
                            <td className="p-4 font-semibold font-mono text-brand-textMuted truncate max-w-[120px]">{tx.paymentId}</td>
                            <td className="p-4 font-bold text-white">{tx.userId?.name || 'Guest'}</td>
                            <td className="p-4">{tx.mobileNumber}</td>
                            <td className="p-4">{tx.networkId?.name}</td>
                            <td className="p-4 text-right font-bold">Rs. {tx.amount}</td>
                            <td className="p-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                                tx.status === 'success'
                                  ? 'bg-brand-success/15 text-brand-success'
                                  : tx.status === 'refunded'
                                    ? 'bg-brand-purple/15 text-brand-purple'
                                    : 'bg-brand-danger/15 text-brand-danger'
                              }`}>
                                {tx.status}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              {tx.status === 'success' ? (
                                <button
                                  onClick={() => handleRefund(tx._id)}
                                  disabled={actionLoading}
                                  className="px-2.5 py-1 border border-brand-danger/40 text-brand-danger hover:bg-brand-danger/10 rounded-lg font-semibold text-[10px] transition-colors"
                                >
                                  Refund
                                </button>
                              ) : (
                                <span className="text-[10px] text-brand-textMuted">-</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
