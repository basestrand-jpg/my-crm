import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import AnalyticsCards from '../components/AnalyticsCards.jsx';
import ProductsSection from '../components/ProductsSection.jsx';
import DashboardSchedule from '../components/DashboardSchedule.jsx';
import NotesSection from '../components/NotesSection.jsx';
import TeamChatSection from '../components/TeamChatSection.jsx';
import Sidebar from '../components/Sidebar.jsx'; 

const socket = io('http://localhost:5000');

export default function Dashboard() {
  const [currentTab, setCurrentTab] = useState('Dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const chatEndRef = useRef(null);

  const [paymentLoading, setPaymentLoading] = useState(false);

  const myName = localStorage.getItem('user_name') || 'Team Member';
  const myCompany = localStorage.getItem('company_group') || 'individual';
  const myEmail = localStorage.getItem('user_email') || 'info@28daydiet.co.za';

  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'USD');
  const [customers, setCustomers] = useState([
    { id: '1', name: 'Sarah Connor', company: 'Cyberdyne Systems', value: 12000, status: 'Lead' },
    { id: '2', name: 'Bruce Wayne', company: 'Wayne Enterprises', value: 45000, status: 'Closed Deal' }
  ]);

  const currencySymbols = { USD: '$', ZAR: 'R', GBP: '£', EUR: '€' };
  const currencyRates = { USD: 1, ZAR: 18.5, GBP: 0.78, EUR: 0.92 };

  const currentRate = currencyRates[currency] || 1;
  const currentSymbol = currencySymbols[currency] || '$';

  useEffect(() => {
    socket.emit('join_company_room', myCompany);
  }, [myCompany]);

  const toggleCustomerStatus = (idx) => {
    const updated = customers.map((c, i) => i === idx ? { ...c, status: c.status === 'Lead' ? 'Closed Deal' : 'Lead' } : c);
    setCustomers(updated);
  };

  // CLEANED DIRECT CHECKOUT STRING FOR IMMEDIATE LOADING
  const handleLivePayfastSubscription = () => {
    setPaymentLoading(true);

    const mId = '11710569';
    const mKey = '43aghp3pgq1a7';
    const rUrl = encodeURIComponent('http://localhost:5173/dashboard?payment=success');
    const cUrl = encodeURIComponent('http://localhost:5173/dashboard?payment=cancel');
    const nUrl = encodeURIComponent('http://localhost:5000/api/payfast-notify');
    const email = encodeURIComponent(myEmail.trim());
    const item = encodeURIComponent('NovaCRM Monthly Premium Subscription Plan');

    // Straight line target to live processing server paths to avoid endless local connection stalls
    const checkoutUrl = `https://payfast.co.za{mId}&merchant_key=${mKey}&return_url=${rUrl}&cancel_url=${cUrl}&notify_url=${nUrl}&name_first=CRM&name_last=Subscriber&email_address=${email}&m_payment_id=SUB-${Date.now()}&amount=50.00&item_name=${item}&subscription_type=1&billing_cycle=3&frequency=3&cycles=0`;

    window.location.href = checkoutUrl;
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div className="flex min-h-screen bg-slate-100 w-full relative font-sans text-slate-800">
      
      {/* 1. YOUR ORIGINAL WORKSPACE SIDEBAR LOOPS */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} customersCount={customers.length} />

      {/* ORIGINAL WRAPPER CONTAINER GRID */}
      <main className="flex-1 p-8 flex flex-col h-screen overflow-hidden">
        <div className="flex items-center justify-between mb-6 shrink-0">
          <div>
            <h1 className="text-4xl font-black text-slate-900">
              {currentTab === 'Dashboard' ? 'Workspace Dashboard' : currentTab === 'TeamChat' ? 'Secure Team Networks' : currentTab}
            </h1>
          </div>
        </div>

        {/* 2. ALL YOUR EXACT ORIGINAL DASHBOARD CORE SCENE MODULES */}
        {currentTab === 'Dashboard' && <DashboardSchedule />}
        {currentTab === 'Products' && <ProductsSection currencySymbol={currentSymbol} currencyRate={currentRate} />}
        {currentTab === 'Notes' && <NotesSection />}
        {currentTab === 'TeamChat' && <TeamChatSection socket={socket} myName={myName} myCompany={myCompany} chatEndRef={chatEndRef} />}
      </main>

      {/* ================= TOTAL HARD-LOCK OVERLAY DISPLAY CURTAIN ================= */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw', backgroundColor: '#0f172a', fontFamily: 'sans-serif', position: 'fixed', top: 0, left: 0, zIndex: 99999 }}>
        <div style={{ padding: '48px 36px', borderRadius: '28px', maxWidth: '440px', width: '90%', textAlign: 'center', backgroundColor: '#ffffff', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: '1px solid #e2e8f0' }}>
          
          <div style={{ marginBottom: '28px' }}>
            <div style={{ width: '64px', height: '64px', backgroundColor: '#eff6ff', borderRadius: '50%', display: 'flex', center: 'center', justifyContent: 'center', alignItems: 'center', margin: '0 auto 20px auto', fontSize: '28px' }}>🔒</div>
            <h2 style={{ color: '#0f172a', fontSize: '26px', fontWeight: '900', margin: '0 0 10px 0' }}>Subscription Required</h2>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>Access to your CRM database is locked. Activate your monthly subscription plan to proceed.</p>
          </div>
          
          <div style={{ backgroundColor: '#f8fafc', padding: '24px 20px', borderRadius: '20px', marginBottom: '28px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '12px', fontWeight: '800', color: '#2563eb', display: 'block', marginBottom: '6px', letterSpacing: '0.05em' }}>MONTHLY AUTO-BILLING</span>
            <span style={{ fontSize: '46px', fontWeight: '900', color: '#1e3a8a', display: 'block' }}>R50.00</span>
            <span style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginTop: '10px' }}>Billed on this same date every month. Processed securely via Payfast.</span>
          </div>
          
          <button 
            onClick={handleLivePayfastSubscription} 
            disabled={paymentLoading}
            style={{ backgroundColor: '#2563eb', color: '#ffffff', padding: '18px 32px', fontWeight: '700', fontSize: '16px', border: 'none', borderRadius: '16px', cursor: 'pointer', width: '100%', boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.3)', marginBottom: '16px' }}
          >
            {paymentLoading ? 'Connecting to Secure Server...' : 'Pay R50.00 and Unlock Now'}
          </button>

          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '13px', cursor: 'pointer', textDecoration: 'underline' }}>
            Log out of workspace
          </button>
        </div>
      </div>

    </div>
  );
}
