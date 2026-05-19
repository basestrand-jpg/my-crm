import React, { useState } from 'react';

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Dynamically grab user details from login session memory
  const myEmail = localStorage.getItem('user_email') || 'info@28daydiet.co.za';
  const myName = localStorage.getItem('user_name') || 'NovaCRM';

  const handlePayfastSubscription = async () => {
    setLoading(true);
    setError('');
    try {
      // Requests the checkout token from your local server.js configuration setup
      const response = await fetch('http://localhost:5000/api/create-payfast-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: myEmail,
          userId: localStorage.getItem('user_id') || 'USER-' + Date.now()
        })
      });

      if (!response.ok) {
        throw new Error('Could not establish parameter links with the backend service.');
      }

      const data = await response.json();
      if (data.url) {
        // Automatically redirects your browser straight to your personal live Payfast portal page
        window.location.href = data.url; 
      } else {
        throw new Error('Invalid endpoint routing data response matrix returned.');
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      width: '100vw',
      backgroundColor: '#0f172a', // Clean premium dark lock background
      fontFamily: 'sans-serif',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 9999 // Overlays completely on top of everything else
    }}>
      <div style={{ 
        padding: '48px 36px', 
        borderRadius: '28px', 
        maxWidth: '440px', 
        width: '90%',
        textAlign: 'center',
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        border: '1px solid #e2e8f0'
      }}>
        
        {/* Visual Lock Notification Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            backgroundColor: '#eff6ff',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '0 auto 20px auto',
            fontSize: '28px'
          }}>
            🔒
          </div>
          <h2 style={{ color: '#0f172a', fontSize: '26px', fontWeight: '900', margin: '0 0 10px 0', trackingTight: '-0.025em' }}>
            Subscription Required
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.6', margin: 0, padding: '0 10px' }}>
            Access to your workspace workspace is locked. Activate your subscription package to deploy tools.
          </p>
        </div>
        
        {/* Exact Pricing Detail Parameters Area */}
        <div style={{ backgroundColor: '#f8fafc', padding: '24px 20px', borderRadius: '20px', marginBottom: '28px', border: '1px solid #f1f5f9' }}>
          <span style={{ fontSize: '12px', fontWeight: '800', color: '#3b82f6', display: 'block', marginBottom: '6px', letterSpacing: '0.05em' }}>
            MONTHLY SUBSCRIPTION PLAN
          </span>
          <span style={{ fontSize: '46px', fontWeight: '900', color: '#1e3a8a', display: 'block', lineHeight: '1' }}>
            R50.00
          </span>
          <span style={{ fontSize: '13px', color: '#94a3b8', display: 'block', marginTop: '10px', lineHeight: '1.4' }}>
            Deducted automatically on this same date every month. Handled securely by Payfast.
          </span>
        </div>
        
        {/* Error Alert Box Notification */}
        {error && (
          <div style={{ 
            backgroundColor: '#fef2f2', 
            color: '#b91c1c', 
            padding: '14px', 
            borderRadius: '12px', 
            fontSize: '13px', 
            marginBottom: '20px',
            textAlign: 'left',
            border: '1px solid #fee2e2',
            lineHeight: '1.4'
          }}>
            ⚠️ <strong>System Warning:</strong> {error}
          </div>
        )}
        
        {/* Core Submission Interface Button */}
        <button 
          onClick={handlePayfastSubscription} 
          disabled={loading}
          style={{
            backgroundColor: loading ? '#93c5fd' : '#2563eb',
            color: '#ffffff',
            padding: '18px 32px',
            fontWeight: '700',
            fontSize: '16px',
            border: 'none',
            borderRadius: '16px',
            cursor: loading ? 'not-allowed' : 'pointer',
            width: '100%',
            boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.3)',
            transition: 'all 0.2s',
            marginBottom: '16px'
          }}
        >
          {loading ? 'Opening Secure Payfast Gateway...' : 'Activate Subscription (R50.00)'}
        </button>

        {/* Safety Exit Option */}
        <button
          onClick={handleLogout}
          style={{
            background: 'none',
            border: 'none',
            color: '#94a3b8',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          Log out of account
        </button>

      </div>
    </div>
  );
}
