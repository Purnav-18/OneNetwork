import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Sidebar from '../components/Sidebar';
import { api } from '../context/AuthContext';
import {
  setMobileNumber,
  setNetwork,
  setSelectedPlan,
  setStep,
  nextStep,
  prevStep,
  resetRecharge,
} from '../store/rechargeSlice';
import {
  Phone,
  Radio,
  FileText,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Wifi,
  Bookmark,
  Plus,
  ArrowRight,
  ArrowLeft,
  Tv,
  PhoneCall,
  Clock,
  Database,
  Mail,
  Download
} from 'lucide-react';

const Recharge = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const platformFee = 2; // ₹2 platform fee

  // Print PDF Invoice generator
  const handlePrintInvoice = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Pop-up blocked! Please allow pop-ups to print/download invoice.');
      return;
    }
    const invoiceHtml = `
      <html>
        <head>
          <title>One Network Invoice - ${transactionResult?.paymentId}</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; padding: 40px; line-height: 1.6; }
            .invoice-box { max-width: 800px; margin: auto; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0, 0, 0, 0.05); padding: 40px; border-radius: 12px; }
            .header-row { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #3B82F6; padding-bottom: 20px; margin-bottom: 30px; }
            .brand { font-size: 28px; font-weight: 800; color: #0F0C20; letter-spacing: -0.5px; }
            .brand span { color: #3B82F6; }
            h1 { color: #3B82F6; margin: 0; font-size: 28px; font-weight: 900; }
            .info-table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
            .info-table td { padding: 8px 0; font-size: 14px; vertical-align: top; }
            .info-header { font-weight: bold; color: #777; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; margin-bottom: 5px; }
            .details-table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
            .details-table th { background: #f8fafc; border-bottom: 2px solid #e2e8f0; padding: 14px; font-weight: 800; text-align: left; font-size: 12px; text-transform: uppercase; }
            .details-table td { border-bottom: 1px solid #edf2f7; padding: 14px; font-size: 14px; }
            .summary-table { width: 320px; margin-left: auto; margin-right: 0; border-collapse: collapse; margin-top: 20px; }
            .summary-table td { padding: 10px 14px; font-size: 14px; }
            .summary-table .total { font-weight: bold; color: #3B82F6; font-size: 18px; border-top: 2px solid #3B82F6; background: #eff6ff; border-radius: 6px; }
            .footer { text-align: center; margin-top: 60px; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 30px; }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <div class="header-row">
              <div>
                <div class="brand">One<span>Network</span></div>
                <div style="font-size: 12px; color: #64748b; font-weight: 500;">One Platform. Every Network. Instant Recharge.</div>
              </div>
              <div style="text-align: right;">
                <h1>INVOICE</h1>
                <div style="font-size: 12px; color: #64748b; font-weight: bold; margin-top: 5px;">Invoice: INV-${transactionResult?._id?.slice(-6).toUpperCase() || 'SUCCESS'}</div>
                <div style="font-size: 12px; color: #64748b;">Date: ${new Date(transactionResult?.createdAt || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              </div>
            </div>
            
            <table class="info-table">
              <tr>
                <td style="width: 50%;">
                  <div class="info-header">Billed To</div>
                  <strong>Name:</strong> Purnav Bhatt<br/>
                  <strong>Email:</strong> purnavbhatt@gmail.com<br/>
                  <strong>Mobile:</strong> ${transactionResult?.mobileNumber || mobileNumber}
                </td>
                <td style="width: 50%; text-align: right;">
                  <div class="info-header">Transaction Details</div>
                  <strong>Operator:</strong> ${network?.name || 'Jio'}<br/>
                  <strong>Status:</strong> Successful (Completed)<br/>
                  <strong>Payment ID:</strong> ${transactionResult?.paymentId || 'pay_mock_verified'}
                </td>
              </tr>
            </table>

            <table class="details-table">
              <thead>
                <tr>
                  <th>Item Description</th>
                  <th>Validity</th>
                  <th>Package Benefits</th>
                  <th style="text-align: right;">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight: 700; color: #0F0C20;">${selectedPlan?.name || 'Mobile Recharge Pack'}</td>
                  <td>${selectedPlan?.validityDays || 28} Days</td>
                  <td style="color: #64748b; font-size: 13px;">${selectedPlan?.dataLimit || '1.5GB/Day'} Data, ${selectedPlan?.talktime || 'Unlimited'} Voice Calls, ${selectedPlan?.sms || '100 SMS/Day'}</td>
                  <td style="text-align: right; font-weight: 700;">₹${selectedPlan?.price || 0}.00</td>
                </tr>
              </tbody>
            </table>

            <table class="summary-table">
              <tr>
                <td style="color: #64748b;">Plan Amount:</td>
                <td style="text-align: right; font-weight: 600;">₹${selectedPlan?.price || 0}.00</td>
              </tr>
              <tr>
                <td style="color: #64748b;">Platform Convenience Fee:</td>
                <td style="text-align: right; font-weight: 600;">₹${platformFee}.00</td>
              </tr>
              <tr class="total">
                <td>Total Amount Paid:</td>
                <td style="text-align: right; font-weight: 800;">₹${Number(selectedPlan?.price || 0) + platformFee}.00</td>
              </tr>
            </table>

            <div class="footer">
              <p>Thank you for choosing One Network for your mobile recharges.</p>
              <p>This is a system-generated secure tax invoice receipt and does not require a physical signature.</p>
              <p style="margin-top: 10px; font-weight: 600; color: #64748b;">One Network Telecom Utilities Ltd.</p>
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `;
    printWindow.document.write(invoiceHtml);
    printWindow.document.close();
  };

  // Redux state
  const { mobileNumber, network, selectedPlan, step } = useSelector(
    (state) => state.recharge
  );

  // Component state
  const [providers, setProviders] = useState([]);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [plans, setPlans] = useState([]);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('popular');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [transactionResult, setTransactionResult] = useState(null);
  
  // Contacts to add/save
  const [savedContacts, setSavedContacts] = useState([]);
  const [newContactName, setNewContactName] = useState('');
  const [savingContact, setSavingContact] = useState(false);

  // Errors
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch carriers
  const fetchProviders = async () => {
    try {
      const res = await api.get('/networks');
      if (res.data.success) {
        setProviders(res.data.data);
      }
    } catch (e) {
      console.error('Error fetching networks', e.message);
    } finally {
      setLoadingProviders(false);
    }
  };

  // Fetch plans when network or category changes
  const fetchPlans = async () => {
    if (!network) return;
    setLoadingPlans(true);
    try {
      const res = await api.get(`/plans?network=${network.code}&category=${selectedCategory}`);
      if (res.data.success) {
        setPlans(res.data.data);
      }
    } catch (e) {
      console.error('Error fetching plans', e.message);
    } finally {
      setLoadingPlans(false);
    }
  };

  // Load saved contacts
  const fetchContacts = async () => {
    try {
      const res = await api.get('/profile/saved-numbers');
      if (res.data.success) {
        setSavedContacts(res.data.data);
      }
    } catch (e) {
      console.error('Error loading contacts', e.message);
    }
  };

  // Read URL params (e.g. from Dashboard quick recharge)
  useEffect(() => {
    fetchProviders();
    fetchContacts();

    const urlMobile = searchParams.get('mobile');
    const urlProviderCode = searchParams.get('provider');

    if (urlMobile && urlMobile.length === 10) {
      dispatch(setMobileNumber(urlMobile));
      if (urlProviderCode) {
        // Find operator by code
        api.get('/networks').then((res) => {
          if (res.data.success) {
            const matched = res.data.data.find(
              (n) => n.code === urlProviderCode.toLowerCase()
            );
            if (matched) {
              dispatch(setNetwork(matched));
              dispatch(setStep(3)); // Jump directly to plans selection
            } else {
              dispatch(setStep(2)); // Proceed to operator select
            }
          }
        });
      } else {
        dispatch(setStep(2));
      }
    } else {
      dispatch(resetRecharge());
    }
  }, [searchParams]);

  // Fetch plans whenever network provider or category tab changes
  useEffect(() => {
    fetchPlans();
  }, [network, selectedCategory]);

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!mobileNumber || !/^\d{10}$/.test(mobileNumber)) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }
    dispatch(nextStep());
  };

  const handleProviderSelect = (prov) => {
    dispatch(setNetwork(prov));
    dispatch(nextStep());
  };

  const handlePlanSelect = (plan) => {
    dispatch(setSelectedPlan(plan));
    dispatch(nextStep());
  };

  // Save number in profile contacts list
  const handleSaveContact = async () => {
    if (!newContactName) return;
    setSavingContact(true);
    try {
      const res = await api.post('/profile/saved-numbers', {
        name: newContactName,
        mobileNumber,
        networkId: network._id,
      });
      if (res.data.success) {
        setSuccessMsg('Contact saved successfully!');
        fetchContacts();
        setNewContactName('');
      }
    } catch (e) {
      setErrorMsg(e.response?.data?.error || 'Failed to save contact');
    } finally {
      setSavingContact(false);
    }
  };

  // Initiate Payment Gateway session (Stripe / Mock checkouts)
  const handleInitiatePayment = async () => {
    setPaymentLoading(true);
    setErrorMsg('');
    try {
      const res = await api.post('/recharges/initiate', {
        mobileNumber,
        planId: selectedPlan._id,
      });
      if (res.data.success) {
        // If Stripe redirected
        if (res.data.checkoutUrl) {
          window.location.href = res.data.checkoutUrl;
          return;
        }

        // Mock payment flow
        const payId = res.data.paymentId;
        // Verify payment automatically as success for mock
        const verifyRes = await api.post('/recharges/verify', {
          paymentId: payId,
          status: 'success',
        });

        if (verifyRes.data.success) {
          setTransactionResult(verifyRes.data.data);
          dispatch(setStep(6));
        }
      }
    } catch (e) {
      setErrorMsg(e.response?.data?.error || 'Payment gateway connection error');
    } finally {
      setPaymentLoading(false);
    }
  };

  const categories = [
    { id: 'popular', label: 'Popular Plans' },
    { id: 'unlimited', label: 'Unlimited Packs' },
    { id: 'data', label: 'Data Booster' },
    { id: 'ott', label: 'OTT Bundles' },
    { id: 'roaming', label: 'Roaming Packs' },
  ];

  return (
    <div className="flex bg-[#0F0C20] min-h-screen text-gray-100 font-sans">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="glow-bg-purple top-[-100px] right-0"></div>

        {/* Step Indicator Progress Bar */}
        {step < 6 && (
          <div className="max-w-3xl mx-auto mb-10">
            <div className="flex justify-between items-center text-xs text-brand-textMuted font-semibold mb-3">
              <span className={step >= 1 ? 'text-brand-accent' : ''}>1. Mobile</span>
              <span className={step >= 2 ? 'text-brand-accent' : ''}>2. Provider</span>
              <span className={step >= 3 ? 'text-brand-accent' : ''}>3. Select Plan</span>
              <span className={step >= 4 ? 'text-brand-accent' : ''}>4. Review</span>
              <span className={step >= 5 ? 'text-brand-accent' : ''}>5. Checkout</span>
            </div>
            <div className="h-1.5 w-full bg-brand-border/40 rounded-full overflow-hidden">
              <div 
                className="h-full bg-brand-accent transition-all duration-300"
                style={{ width: `${(step / 5) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="max-w-2xl mx-auto glass p-8 rounded-3xl border border-brand-border/60">
          
          {/* STEP 1: ENTER MOBILE NUMBER */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-2 mb-4">
                <h2 className="text-xl font-bold text-white">Select Target Number</h2>
                <p className="text-xs text-brand-textMuted">Type in the mobile number you wish to recharge</p>
              </div>

              {errorMsg && (
                <div className="bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2 text-xs text-brand-danger">
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleMobileSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => dispatch(setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10)))}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full bg-[#161233]/70 border border-brand-border focus:border-brand-accent rounded-xl pl-12 pr-4 py-4 text-lg font-bold tracking-wider focus:outline-none transition-colors text-white placeholder-brand-textMuted/45"
                  />
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-textMuted" size={20} />
                </div>

                <button
                  type="submit"
                  disabled={mobileNumber.length !== 10}
                  className="w-full bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-brand-accent/10 flex items-center justify-center text-sm gap-2"
                >
                  Proceed <ArrowRight size={16} />
                </button>
              </form>

              {/* Saved Contacts List Shortcut */}
              {savedContacts.length > 0 && (
                <div className="pt-6 border-t border-brand-border/40">
                  <span className="text-xs font-semibold text-brand-textMuted block mb-3">Saved Contacts Shortcut</span>
                  <div className="grid grid-cols-2 gap-3">
                    {savedContacts.map((contact, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          dispatch(setMobileNumber(contact.mobileNumber));
                          dispatch(setNetwork(contact.networkId));
                          dispatch(setStep(3)); // Jump directly to plans
                        }}
                        className="bg-brand-card/45 border border-brand-border/60 hover:border-brand-accent/40 rounded-xl p-3 flex items-center gap-3 text-left transition-all hover:bg-brand-border/25"
                      >
                        <div className="p-2 rounded-lg bg-brand-accent/10 text-brand-accent font-bold text-xs uppercase w-9 text-center">
                          {contact.networkId.code.slice(0, 3)}
                        </div>
                        <div>
                          <span className="font-bold text-xs text-white block truncate max-w-[120px]">{contact.name}</span>
                          <span className="text-[10px] text-brand-textMuted block">{contact.mobileNumber}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: SELECT PROVIDER */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <button onClick={() => dispatch(prevStep())} className="text-brand-textMuted hover:text-white">
                  <ArrowLeft size={20} />
                </button>
                <div className="text-left">
                  <h2 className="text-xl font-bold text-white">Select Operator</h2>
                  <p className="text-xs text-brand-textMuted">Pick the active provider for {mobileNumber}</p>
                </div>
              </div>

              {loadingProviders ? (
                <div className="space-y-4 py-8 animate-pulse">
                  {[1, 2, 3].map(i => <div key={i} className="h-16 bg-brand-border/40 rounded-xl"></div>)}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {providers.map((prov, i) => (
                    <button
                      key={i}
                      onClick={() => handleProviderSelect(prov)}
                      className="bg-brand-card/40 hover:bg-brand-card border border-brand-border/60 hover:border-brand-accent/50 p-4 rounded-2xl flex items-center justify-between text-left transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-[#0F0C20]/60 border border-brand-border text-brand-accent">
                          <Radio size={20} />
                        </div>
                        <div>
                          <span className="font-bold text-sm text-white block">{prov.name}</span>
                          <span className="text-[10px] text-brand-textMuted block">Coverage: {prov.coveragePercent}%</span>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        prov.status === 'active' ? 'bg-brand-success/15 text-brand-success' : 'bg-brand-danger/15 text-brand-danger'
                      }`}>
                        {prov.status}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: SELECT RECHARGE PLAN */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-brand-border/40 pb-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => dispatch(setStep(1))} className="text-brand-textMuted hover:text-white">
                    <ArrowLeft size={20} />
                  </button>
                  <div>
                    <h2 className="text-lg font-bold text-white">Select a Plan</h2>
                    <p className="text-xs text-brand-textMuted">Recharging: <strong>{mobileNumber}</strong> ({network?.name})</p>
                  </div>
                </div>
                <button 
                  onClick={() => dispatch(setStep(2))}
                  className="text-xs text-brand-accent hover:underline font-semibold"
                >
                  Change Operator
                </button>
              </div>

              {/* Category tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-brand-accent text-white shadow-md'
                        : 'bg-brand-card/40 border border-brand-border/60 text-brand-textMuted hover:text-white hover:bg-brand-border/25'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Plans list */}
              {loadingPlans ? (
                <div className="space-y-4 py-8 animate-pulse">
                  {[1, 2].map(i => <div key={i} className="h-28 bg-brand-border/40 rounded-xl"></div>)}
                </div>
              ) : plans.length === 0 ? (
                <div className="h-40 flex items-center justify-center text-xs text-brand-textMuted italic border border-dashed border-brand-border rounded-xl">
                  No plans available in this category for {network?.name}.
                </div>
              ) : (
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin">
                  {plans.map((plan) => (
                    <div 
                      key={plan._id}
                      className="bg-brand-card/45 hover:bg-brand-card/75 border border-brand-border/60 hover:border-brand-accent/50 p-5 rounded-2xl flex flex-col md:flex-row justify-between gap-4 transition-all"
                    >
                      <div className="space-y-3 flex-1">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-bold text-white text-sm">{plan.name}</h3>
                            <span className="text-[10px] text-brand-accent font-semibold bg-brand-accent/15 px-2.5 py-0.5 rounded-full mt-1.5 inline-block">
                              {plan.category.toUpperCase()}
                            </span>
                          </div>
                          <span className="text-lg font-extrabold text-white md:hidden">Rs. {plan.price}</span>
                        </div>

                        {/* Plan details grid */}
                        <div className="grid grid-cols-3 gap-2.5 text-xs text-brand-textMuted bg-[#0F0C20]/40 p-2.5 rounded-xl border border-brand-border/40">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] uppercase tracking-wider text-brand-textMuted/60 flex items-center gap-0.5"><Clock size={10} /> Validity</span>
                            <span className="font-bold text-white text-[11px]">{plan.validityDays} Days</span>
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] uppercase tracking-wider text-brand-textMuted/60 flex items-center gap-0.5"><Database size={10} /> Data</span>
                            <span className="font-bold text-white text-[11px]">{plan.dataLimit}</span>
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] uppercase tracking-wider text-brand-textMuted/60 flex items-center gap-0.5"><PhoneCall size={10} /> Calls</span>
                            <span className="font-bold text-white text-[11px]">{plan.talktime}</span>
                          </div>
                        </div>

                        {/* OTT/Extra Benefits */}
                        {plan.benefits?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {plan.benefits.map((ben, bIdx) => (
                              <span key={bIdx} className="text-[9px] text-brand-text bg-brand-border/40 px-2 py-0.5 rounded flex items-center gap-1">
                                <Tv size={10} className="text-brand-purple" /> {ben}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Select Plan Button */}
                      <div className="flex flex-row md:flex-col justify-between md:justify-center items-center md:items-end gap-3 min-w-[120px] border-t md:border-t-0 border-brand-border/40 pt-3 md:pt-0">
                        <span className="text-xl font-extrabold text-white hidden md:block">Rs. {plan.price}</span>
                        <button
                          onClick={() => handlePlanSelect(plan)}
                          className="bg-brand-accent hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center gap-1 w-full md:w-auto justify-center"
                        >
                          Select <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 4: REVIEW ORDER */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4 border-b border-brand-border/40 pb-4">
                <button onClick={() => dispatch(setStep(3))} className="text-brand-textMuted hover:text-white">
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <h2 className="text-xl font-bold text-white">Review Recharge</h2>
                  <p className="text-xs text-brand-textMuted">Double check details before payment checkout</p>
                </div>
              </div>

              {errorMsg && (
                <div className="bg-brand-danger/10 border border-brand-danger/30 p-3 rounded-lg flex items-center gap-2 text-xs text-brand-danger">
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="bg-brand-success/10 border border-brand-success/30 p-3 rounded-lg flex items-center gap-2 text-xs text-brand-success">
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="space-y-4">
                {/* Summary Table */}
                <div className="bg-[#0F0C20]/60 border border-brand-border/60 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-textMuted">Target Number</span>
                    <span className="font-bold text-white">{mobileNumber}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-textMuted">Operator</span>
                    <span className="font-bold text-white">{network?.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-textMuted">Plan Selected</span>
                    <span className="font-bold text-white">{selectedPlan?.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-textMuted">Validity</span>
                    <span className="font-bold text-white">{selectedPlan?.validityDays} Days</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-textMuted">Benefits</span>
                    <span className="font-bold text-white">{selectedPlan?.dataLimit} data, {selectedPlan?.talktime} calls</span>
                  </div>
                  
                  <div className="border-t border-brand-border/40 pt-4 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-brand-textMuted">Plan Price</span>
                      <span className="font-semibold text-white">Rs. {selectedPlan?.price}.00</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-brand-textMuted">Platform Convenience Fee</span>
                      <span className="font-semibold text-brand-accent">Rs. {platformFee}.00</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-brand-border pt-2">
                      <span className="font-bold text-sm text-white">Total Amount</span>
                      <span className="font-extrabold text-xl text-brand-accent">Rs. {selectedPlan?.price + platformFee}.00</span>
                    </div>
                  </div>
                </div>

                {/* Save number optional form */}
                {!savedContacts.some((c) => c.mobileNumber === mobileNumber) && (
                  <div className="bg-brand-card/35 border border-brand-border/40 p-4 rounded-xl flex gap-2.5 items-center justify-between">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={newContactName}
                        onChange={(e) => setNewContactName(e.target.value)}
                        placeholder="Label contact (e.g. Mom, Work)"
                        className="bg-[#0f0c20]/60 border border-brand-border focus:border-brand-accent rounded-lg px-3 py-2 text-xs focus:outline-none text-white w-full"
                      />
                    </div>
                    <button
                      onClick={handleSaveContact}
                      disabled={savingContact || !newContactName}
                      className="bg-brand-purple hover:bg-purple-600 disabled:bg-brand-purple/40 px-3 py-2 text-xs font-semibold text-white rounded-lg flex items-center gap-1.5"
                    >
                      <Bookmark size={12} /> Save Contact
                    </button>
                  </div>
                )}

                <button
                  onClick={handleInitiatePayment}
                  disabled={paymentLoading}
                  className="w-full bg-brand-accent hover:bg-blue-600 disabled:bg-brand-accent/50 text-white font-bold py-3.5 rounded-xl transition-all shadow-md shadow-brand-accent/15 flex items-center justify-center text-sm gap-2"
                >
                  {paymentLoading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-white"></div>
                  ) : `Pay Rs. ${selectedPlan?.price + platformFee}.00 Now`}
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: SUCCESS SCREEN & INVOICE */}
          {step === 6 && (
            <div className="space-y-6 py-6 text-center">
              <div className="w-16 h-16 rounded-full bg-brand-success/15 text-brand-success flex items-center justify-center mx-auto mb-4 animate-bounce">
                <CheckCircle size={36} />
              </div>
              <h2 className="text-2xl font-extrabold text-brand-success">Recharge Successful</h2>
              <p className="text-xs text-brand-textMuted max-w-sm mx-auto leading-relaxed">
                Your mobile recharge of Rs. {transactionResult?.amount} has been successfully completed for {transactionResult?.mobileNumber}.
              </p>

              {/* Invoice section */}
              {transactionResult && (
                <div className="bg-[#0F0C20]/80 border border-brand-border/60 rounded-2xl p-6 text-left max-w-md mx-auto space-y-4 text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-brand-border/40">
                    <span className="font-bold text-white text-sm">Invoice Receipt</span>
                    <span className="text-[10px] text-brand-textMuted">INV-{transactionResult._id?.slice(-6).toUpperCase()}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-brand-textMuted">Mobile Number:</span>
                      <span className="font-semibold text-white">{transactionResult.mobileNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-textMuted">Payment ID:</span>
                      <span className="font-semibold text-white truncate max-w-[150px]">{transactionResult.paymentId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-textMuted">Date & Time:</span>
                      <span className="font-semibold text-white">{new Date(transactionResult.createdAt).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-textMuted">Payment Gateway:</span>
                      <span className="font-semibold text-white capitalize">{transactionResult.paymentGateway}</span>
                    </div>
                    <div className="flex justify-between border-t border-brand-border/40 pt-2 text-[10px] text-brand-textMuted">
                      <span>Plan Price:</span>
                      <span>Rs. {selectedPlan?.price}.00</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-brand-textMuted">
                      <span>Platform Fee:</span>
                      <span>Rs. {platformFee}.00</span>
                    </div>
                    <div className="flex justify-between border-t border-brand-border/40 pt-2 font-bold">
                      <span className="text-white">Paid Amount:</span>
                      <span className="text-brand-accent">Rs. {Number(selectedPlan?.price) + platformFee}.00</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 max-w-sm mx-auto">
                <button
                  onClick={() => {
                    dispatch(resetRecharge());
                    navigate('/dashboard');
                  }}
                  className="flex-1 border border-brand-border hover:bg-brand-border/30 text-gray-300 font-semibold py-2.5 rounded-xl text-xs transition-colors"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={handlePrintInvoice}
                  className="flex-1 bg-brand-accent hover:bg-blue-600 text-white font-semibold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Download size={14} /> Download PDF
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Recharge;
