import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Wifi, 
  CreditCard, 
  MapPin, 
  ShieldCheck, 
  History, 
  ArrowRight, 
  Zap,
  CheckCircle,
  Sun,
  Moon
} from 'lucide-react';

const Landing = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen bg-[#0F0C20] text-gray-100 overflow-hidden font-sans">
      {/* Decorative Blur Orbs */}
      <div className="glow-bg-purple top-[-200px] left-[-100px]"></div>
      <div className="glow-bg-blue top-[20%] right-[-150px]"></div>
      <div className="glow-bg-purple bottom-[10%] left-[20%]"></div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-brand-border/40 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-accent p-2 rounded-lg text-white">
              <Wifi size={24} className="animate-pulse" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-white">
              One<span className="text-brand-accent">Network</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-brand-accent transition-colors text-sm font-medium">Features</a>
            <a href="#networks" className="text-gray-300 hover:text-brand-accent transition-colors text-sm font-medium">Networks</a>
            <a href="#about" className="text-gray-300 hover:text-brand-accent transition-colors text-sm font-medium">About</a>
            <a href="#contact" className="text-gray-300 hover:text-brand-accent transition-colors text-sm font-medium">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full hover:bg-brand-border/40 text-gray-300 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {user ? (
              <Link 
                to="/dashboard" 
                className="bg-brand-accent hover:bg-blue-600 px-5 py-2 rounded-lg text-sm font-semibold transition-all shadow-md shadow-brand-accent/20 flex items-center gap-2"
              >
                Dashboard <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-brand-accent hover:bg-blue-600 px-5 py-2 rounded-lg text-sm font-semibold transition-all shadow-md shadow-brand-accent/20"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-border/50 border border-brand-border px-3 py-1 rounded-full text-xs font-semibold text-brand-accent">
            <Zap size={14} /> New: Hyperlocal Network Heatmaps Active
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
            One Platform.<br />
            Every Network.<br />
            <span className="text-gradient">Instant Recharge.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-lg leading-relaxed">
            Discover active telecom operators near you, compare live coverages, view real recharge plans, and secure your mobile networks instantly.
          </p>
          <div className="flex gap-4">
            <Link 
              to={user ? "/dashboard" : "/register"} 
              className="bg-brand-accent hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition-all shadow-lg shadow-brand-accent/20 flex items-center gap-2 text-white"
            >
              Get Started Now <ArrowRight size={18} />
            </Link>
            <a 
              href="#features" 
              className="border border-brand-border hover:bg-brand-border/30 px-8 py-3 rounded-lg font-semibold transition-all text-gray-300"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Hero Interactive Visualization */}
        <div className="flex justify-center relative">
          <div className="w-full max-w-[450px] aspect-square rounded-3xl glass-premium p-8 relative flex flex-col justify-between overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/10 to-brand-purple/10 opacity-60"></div>
            
            {/* Telecom Coverage Visualization Graphic */}
            <div className="flex justify-between items-center relative z-10">
              <div className="flex gap-2 items-center">
                <div className="w-3 h-3 bg-brand-success rounded-full animate-ping"></div>
                <span className="text-sm font-semibold">Active Signals Map</span>
              </div>
              <span className="text-xs text-brand-textMuted bg-[#0F0C20] border border-brand-border px-2.5 py-1 rounded-md">Hyperlocal</span>
            </div>

            {/* Simulated Waves */}
            <div className="h-44 w-full relative z-10 flex items-end justify-around gap-2 px-4 py-2 border-b border-brand-border/40">
              <div className="w-8 bg-brand-accent/20 h-[30%] rounded-t-md hover:bg-brand-accent transition-all duration-300 flex items-end justify-center pb-2 text-[10px] font-bold">Vi</div>
              <div className="w-8 bg-brand-purple/30 h-[80%] rounded-t-md hover:bg-brand-purple transition-all duration-300 flex items-end justify-center pb-2 text-[10px] font-bold">Airtel</div>
              <div className="w-8 bg-brand-accent h-[95%] rounded-t-md hover:bg-brand-accent/90 transition-all duration-300 flex items-end justify-center pb-2 text-[10px] font-bold">Jio</div>
              <div className="w-8 bg-brand-pink/20 h-[50%] rounded-t-md hover:bg-brand-pink transition-all duration-300 flex items-end justify-center pb-2 text-[10px] font-bold">BSNL</div>
            </div>

            {/* Stats Card Overlay */}
            <div className="mt-4 flex gap-4 relative z-10 justify-between items-center text-xs">
              <div className="space-y-1">
                <span className="text-brand-textMuted block">Network Quality</span>
                <span className="font-bold text-brand-success text-sm">Excellent (98%)</span>
              </div>
              <div className="space-y-1 text-right">
                <span className="text-brand-textMuted block">Active Users</span>
                <span className="font-bold text-white text-sm">1.2M+ Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid Section */}
      <section id="features" className="bg-[#120E29]/60 py-24 border-y border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Features Built for Next-Gen Telecom</h2>
            <p className="text-brand-textMuted">Recharge any operator, check live network signal availability at your coordinates, and securely complete transactions in seconds.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass p-8 rounded-2xl space-y-4 hover:border-brand-accent/40 transition-all group">
              <div className="bg-brand-accent/10 p-3 w-fit rounded-lg text-brand-accent group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Location-based Discovery</h3>
              <p className="text-brand-textMuted text-sm leading-relaxed">
                Allow location permissions to automatically discover signal strengths, 5G availability, and coverage bounds for Jio, Airtel, Vi, and BSNL in your vicinity.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass p-8 rounded-2xl space-y-4 hover:border-brand-purple/40 transition-all group">
              <div className="bg-brand-purple/10 p-3 w-fit rounded-lg text-brand-purple group-hover:scale-110 transition-transform">
                <CreditCard size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Universal Recharge Gateway</h3>
              <p className="text-brand-textMuted text-sm leading-relaxed">
                No need to download multiple operator applications. Securely recharge any mobile number with our smart plans catalog.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass p-8 rounded-2xl space-y-4 hover:border-brand-pink/40 transition-all group">
              <div className="bg-brand-pink/10 p-3 w-fit rounded-lg text-brand-pink group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Encrypted Aadhaar & Security</h3>
              <p className="text-brand-textMuted text-sm leading-relaxed">
                Full compliance with security protocols. Encrypted Aadhaar card validations, secure JWT cookies, and rate-limiting blocks ensure data protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Networks Section */}
      <section id="networks" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Supported Networks & Real-Time Tracking</h2>
            <p className="text-brand-textMuted leading-relaxed">
              We sync operator plans daily. Compare coverage percentage, signal quality index, and availability of 4G vs 5G networks based on local cell-tower status.
            </p>
            
            <div className="space-y-4">
              {[
                { name: 'Reliance Jio (5G/4G Active)', coverage: '95%' },
                { name: 'Bharti Airtel (5G/4G Active)', coverage: '92%' },
                { name: 'Vodafone Idea (4G Active)', coverage: '84%' },
                { name: 'BSNL Mobile (4G Active)', coverage: '78%' }
              ].map((network, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-brand-success" />
                  <span className="font-semibold text-sm">{network.name} - </span>
                  <span className="text-brand-accent text-sm font-semibold">{network.coverage} Coverage</span>
                </div>
              ))}
            </div>
          </div>

          {/* Graphical Map Representation */}
          <div className="glass rounded-3xl p-6 border border-brand-border/60 relative h-80 flex flex-col justify-center items-center overflow-hidden">
            <div className="absolute inset-0 bg-[#161233]/40"></div>
            <div className="w-16 h-16 rounded-full bg-brand-accent/20 animate-pulse flex items-center justify-center relative z-10">
              <MapPin size={32} className="text-brand-accent" />
            </div>
            <span className="relative z-10 font-semibold text-sm mt-4 text-white">Detecting coverage in your region...</span>
            <span className="relative z-10 text-xs text-brand-textMuted mt-1">Delhi NCR Region</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0818] border-t border-brand-border/40 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-brand-accent p-1.5 rounded text-white">
                <Wifi size={18} />
              </div>
              <span className="font-bold text-lg text-white">OneNetwork</span>
            </div>
            <p className="text-xs text-brand-textMuted max-w-sm">
              One Network is an enterprise-grade utility enabling seamless carrier discoveries and safe network recharges.
            </p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">Legal</h4>
            <ul className="space-y-1 text-xs text-brand-textMuted">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">Support</h4>
            <ul className="space-y-1 text-xs text-brand-textMuted">
              <li><span className="block">Email: support@onenetwork.com</span></li>
              <li><span className="block">Phone: +91 1800-NETWORK</span></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-brand-border/20 text-center text-xs text-brand-textMuted">
          &copy; {new Date().getFullYear()} One Network. All rights reserved. Built for telecom reliability.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
