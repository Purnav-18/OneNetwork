import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { api } from '../context/AuthContext';
import { 
  MapPin, 
  Wifi, 
  TrendingUp, 
  CreditCard, 
  History, 
  Plus, 
  UserCheck,
  Signal,
  RefreshCw,
  Compass
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const Dashboard = () => {
  const navigate = useNavigate();
  const [coords, setCoords] = useState({ lat: 28.6139, lng: 77.2090 }); // Default Delhi NCR
  const [locationName, setLocationName] = useState('New Delhi, India');
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [networks, setNetworks] = useState([]);
  const [loadingNetworks, setLoadingNetworks] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [savedNumbers, setSavedNumbers] = useState([]);
  const [analytics, setAnalytics] = useState({ totalCount: 0, totalAmount: 0 });

  // Quick recharge inputs
  const [quickMobile, setQuickMobile] = useState('');
  const [quickProvider, setQuickProvider] = useState('');

  // Fetch networks at current coordinates
  const fetchNetworks = async (lat, lng) => {
    setLoadingNetworks(true);
    try {
      const res = await api.get(`/networks/nearby?lat=${lat}&lng=${lng}`);
      if (res.data.success) {
        setNetworks(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching networks', err.message);
    } finally {
      setLoadingNetworks(false);
    }
  };

  // Fetch user transaction history and saved numbers
  const fetchDashboardData = async () => {
    try {
      // Transactions
      const txRes = await api.get('/recharges/history');
      if (txRes.data.success) {
        const list = txRes.data.data;
        setTransactions(list);
        
        // Compute simple analytics
        const successful = list.filter(t => t.status === 'success');
        const totalAmt = successful.reduce((acc, curr) => acc + curr.amount, 0);
        setAnalytics({
          totalCount: successful.length,
          totalAmount: totalAmt
        });
      }

      // Saved contacts
      const contactsRes = await api.get('/profile/saved-numbers');
      if (contactsRes.data.success) {
        setSavedNumbers(contactsRes.data.data);
      }
    } catch (err) {
      console.error('Error loading dashboard data', err.message);
    }
  };

  // Request browser geolocation
  const detectLocation = () => {
    setLoadingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng });
          
          // Reverse geocoding using simple open api
          try {
            const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await geoRes.json();
            setLocationName(data.display_name?.split(',').slice(0, 3).join(',') || `Coords: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
          } catch (e) {
            setLocationName(`Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`);
          }
          fetchNetworks(lat, lng);
          setLoadingLocation(false);
        },
        (error) => {
          console.warn('Geolocation blocked or error:', error.message);
          setLocationName('Delhi NCR (Default Location)');
          fetchNetworks(coords.lat, coords.lng);
          setLoadingLocation(false);
        }
      );
    } else {
      setLoadingLocation(false);
      fetchNetworks(coords.lat, coords.lng);
    }
  };

  useEffect(() => {
    detectLocation();
    fetchDashboardData();
  }, []);

  // Format Recharts data (spending trend)
  const chartData = transactions
    .filter(t => t.status === 'success')
    .slice(0, 7)
    .reverse()
    .map(t => ({
      date: new Date(t.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      amount: t.amount
    }));

  // Handle click on Saved Number to fill quick recharge
  const handleQuickRechargeSelect = (item) => {
    setQuickMobile(item.mobileNumber);
    setQuickProvider(item.networkId.code);
  };

  const handleQuickRechargeSubmit = (e) => {
    e.preventDefault();
    if (!quickMobile || quickMobile.length !== 10) return;
    
    // Redirect to Recharge page and pre-fill details using URL query params
    navigate(`/recharge?mobile=${quickMobile}&provider=${quickProvider}`);
  };

  return (
    <div className="flex bg-[#0F0C20] min-h-screen text-gray-100 font-sans">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="glow-bg-purple top-[-100px] right-0"></div>

        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Telecom Dashboard</h1>
            <p className="text-xs text-brand-textMuted mt-1">Manage coverages, discover carrier networks, and recharge connections</p>
          </div>
          
          {/* Geolocation indicator widget */}
          <div className="glass border border-brand-border px-4 py-3 rounded-2xl flex items-center gap-3 w-full md:w-auto">
            <div className="bg-brand-accent/20 p-2 rounded-lg text-brand-accent">
              <MapPin size={18} />
            </div>
            <div className="flex-1">
              <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block">Current Location</span>
              <span className="text-xs font-semibold text-white block truncate max-w-[200px]">{locationName}</span>
            </div>
            <button 
              onClick={detectLocation} 
              disabled={loadingLocation}
              className="p-1.5 rounded-md hover:bg-brand-border/40 text-brand-textMuted hover:text-white transition-colors focus:outline-none"
            >
              <Compass size={16} className={loadingLocation ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {/* Grid widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Widget 1: Network Quality & Signal Strength */}
          <div className="glass p-6 rounded-3xl border border-brand-border/60 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-sm text-white">Signal Discovery</span>
              <button 
                onClick={() => fetchNetworks(coords.lat, coords.lng)}
                className="p-1 rounded-md hover:bg-brand-border/40 text-brand-textMuted hover:text-white"
              >
                <RefreshCw size={14} className={loadingNetworks ? 'animate-spin' : ''} />
              </button>
            </div>

            {loadingNetworks ? (
              <div className="space-y-4 py-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex items-center gap-4 animate-pulse">
                    <div className="w-8 h-8 rounded bg-brand-border/60"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-brand-border/60 rounded w-[40%]"></div>
                      <div className="h-2 bg-brand-border/40 rounded w-[80%]"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {networks.map((net, i) => (
                  <div key={i} className="flex justify-between items-center p-2.5 rounded-xl bg-brand-card/40 border border-brand-border/30 hover:border-brand-accent/30 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-brand-border/40 text-white font-bold text-xs uppercase w-9 text-center">
                        {net.code.slice(0, 3)}
                      </div>
                      <div>
                        <span className="font-bold text-xs text-white">{net.name}</span>
                        <div className="flex gap-1.5 items-center mt-0.5">
                          <span className={`w-2 h-2 rounded-full ${net.status === 'active' ? 'bg-brand-success' : 'bg-brand-danger'}`}></span>
                          <span className="text-[10px] text-brand-textMuted capitalize">{net.status}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      {/* Signal Strength Gauge */}
                      <div className="flex items-end gap-0.5 mb-1 justify-end">
                        {[1, 2, 3, 4, 5].map((bar) => (
                          <div 
                            key={bar} 
                            className={`w-1 rounded-t-sm transition-colors ${
                              bar <= net.signalStrength
                                ? net.signalStrength >= 4
                                  ? 'bg-brand-success'
                                  : net.signalStrength >= 3
                                    ? 'bg-brand-warning'
                                    : 'bg-brand-danger'
                                : 'bg-brand-border'
                            }`}
                            style={{ height: `${bar * 3}px` }}
                          ></div>
                        ))}
                      </div>
                      <span className="text-[10px] text-brand-textMuted font-medium block">
                        {net.has5G ? '5G / 4G' : '4G Only'} ({net.coveragePercent}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Widget 2: Interactive Coverage Map View */}
          <div className="glass p-6 rounded-3xl border border-brand-border/60 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute inset-0 bg-[#161233]/20 pointer-events-none"></div>
            <div className="flex justify-between items-center mb-4 relative z-10">
              <span className="font-bold text-sm text-white">Live Coverage Grid</span>
              <span className="text-[10px] text-brand-accent font-semibold flex items-center gap-1">
                <Compass size={12} className="animate-spin-slow" /> Tracking Active
              </span>
            </div>

            {/* Custom SVG Coverage Heatmap representing overlapping operator signal bubbles */}
            <div className="h-44 w-full bg-[#0b0818] rounded-2xl relative border border-brand-border/40 overflow-hidden flex items-center justify-center">
              <div className="absolute w-2 h-2 bg-brand-accent rounded-full animate-ping z-20"></div>
              <div className="absolute w-1.5 h-1.5 bg-white rounded-full z-20"></div>

              {/* Jio Signal Bubble */}
              <div className="absolute w-28 h-28 rounded-full border border-brand-accent/20 bg-brand-accent/5 animate-pulse-signal z-0" style={{ top: '15%', left: '10%' }}></div>
              {/* Airtel Signal Bubble */}
              <div className="absolute w-32 h-32 rounded-full border border-brand-purple/20 bg-brand-purple/5 z-0" style={{ bottom: '5%', right: '15%' }}></div>
              {/* Vi Signal Bubble */}
              <div className="absolute w-24 h-24 rounded-full border border-brand-pink/20 bg-brand-pink/5 z-0" style={{ top: '25%', right: '5%' }}></div>

              {/* Grid Lines */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border border-brand-text"></div>
                ))}
              </div>

              <div className="absolute bottom-2 left-2 text-[8px] bg-brand-card/85 px-1.5 py-0.5 rounded border border-brand-border text-brand-textMuted">
                Coverage radius: 5.0 KM
              </div>
            </div>

            <div className="mt-4 flex gap-4 text-[10px] text-brand-textMuted justify-between items-center relative z-10">
              <span>Center: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}</span>
              <span className="text-brand-success font-semibold flex items-center gap-0.5">
                ● Optimal Connectivity
              </span>
            </div>
          </div>

          {/* Widget 3: Quick Recharge & Saved Numbers */}
          <div className="glass p-6 rounded-3xl border border-brand-border/60 flex flex-col justify-between">
            <span className="font-bold text-sm text-white mb-4 block">Quick Recharge</span>

            <form onSubmit={handleQuickRechargeSubmit} className="space-y-3">
              <div>
                <input 
                  type="text"
                  value={quickMobile}
                  onChange={(e) => setQuickMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
                />
              </div>

              <div className="flex gap-2">
                <select 
                  value={quickProvider}
                  onChange={(e) => setQuickProvider(e.target.value)}
                  className="flex-1 bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl px-3 py-2.5 text-xs focus:outline-none text-white select-none"
                >
                  <option value="">Operator</option>
                  <option value="jio">Jio</option>
                  <option value="airtel">Airtel</option>
                  <option value="vi">Vi</option>
                  <option value="bsnl">BSNL</option>
                </select>
                <button 
                  type="submit" 
                  disabled={quickMobile.length !== 10}
                  className="bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5"
                >
                  Proceed <CreditCard size={14} />
                </button>
              </div>
            </form>

            {/* Saved numbers slider list */}
            <div className="mt-4 pt-4 border-t border-brand-border/40">
              <span className="text-[10px] text-brand-textMuted uppercase tracking-wider block mb-2">Saved Contacts</span>
              
              {savedNumbers.length === 0 ? (
                <span className="text-[10px] text-brand-textMuted italic">No saved numbers yet. Saved numbers will appear here.</span>
              ) : (
                <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
                  {savedNumbers.map((item, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleQuickRechargeSelect(item)}
                      className="bg-brand-card/60 hover:bg-brand-border/40 border border-brand-border/60 hover:border-brand-accent/40 p-2 rounded-xl text-center min-w-[90px] flex-shrink-0 transition-all text-xs"
                    >
                      <span className="font-semibold text-white block truncate max-w-[80px]">{item.name}</span>
                      <span className="text-[9px] text-brand-textMuted block">{item.mobileNumber}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Analytics & Transactions row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Analytics graph widget */}
          <div className="lg:col-span-2 glass p-6 rounded-3xl border border-brand-border/60">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="font-bold text-sm text-white block">Recharge Analytics</span>
                <span className="text-[10px] text-brand-textMuted">Cumulative expenses over successful transactions</span>
              </div>
              
              <div className="flex gap-6">
                <div className="text-right">
                  <span className="text-[10px] text-brand-textMuted block">Transactions</span>
                  <span className="font-bold text-white text-sm">{analytics.totalCount} Success</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-brand-textMuted block">Amount Spent</span>
                  <span className="font-bold text-brand-accent text-sm">Rs. {analytics.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-56 w-full">
              {chartData.length === 0 ? (
                <div className="h-full w-full flex items-center justify-center text-xs text-brand-textMuted italic border border-dashed border-brand-border rounded-2xl">
                  Recharge transactions data will display on completion of successful payments.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2A2454" opacity={0.3} />
                    <XAxis dataKey="date" stroke="#9CA3AF" fontSize={10} tickLine={false} />
                    <YAxis stroke="#9CA3AF" fontSize={10} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#161233', borderColor: '#2A2454', borderRadius: '12px' }}
                      labelStyle={{ color: '#9CA3AF', fontSize: '11px', fontWeight: 'bold' }}
                      itemStyle={{ color: '#FFF', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorAmount)" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Recent transactions list */}
          <div className="glass p-6 rounded-3xl border border-brand-border/60 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-sm text-white">Recent Transactions</span>
              <Link to="/recharge" className="text-xs text-brand-accent font-semibold hover:underline flex items-center gap-0.5">
                New <Plus size={12} />
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 max-h-[220px] scrollbar-thin pr-1">
              {transactions.length === 0 ? (
                <div className="h-32 flex items-center justify-center text-xs text-brand-textMuted italic">
                  No transaction history found.
                </div>
              ) : (
                transactions.map((tx, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2.5 rounded-xl bg-brand-card/40 border border-brand-border/20">
                    <div className="flex items-center gap-2">
                      <div className="bg-[#0F0C20] p-1.5 rounded-lg text-brand-textMuted">
                        <History size={14} />
                      </div>
                      <div>
                        <span className="font-semibold text-xs text-white block">{tx.mobileNumber}</span>
                        <span className="text-[9px] text-brand-textMuted block">
                          {new Date(tx.createdAt).toLocaleDateString()} • {tx.networkId.name}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-xs text-white block">Rs. {tx.amount}</span>
                      <span className={`text-[9px] font-bold ${
                        tx.status === 'success' 
                          ? 'text-brand-success' 
                          : tx.status === 'pending' 
                            ? 'text-brand-warning' 
                            : 'text-brand-danger'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
