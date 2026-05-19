import { useState, useEffect } from 'react';
import API from '../services/api';

export default function Login() {
  // Navigation View Modes: 'login', 'register_individual', 'join_company', 'forgot_password', 'reset_password'
  const [viewMode, setViewMode] = useState('login'); 
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyGroup, setCompanyGroup] = useState('');
  const [secretPhrase, setSecretPhrase] = useState('');

  // Password Recovery States
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Auto intercept reset tokens appended to the URL by the email link
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      setResetToken(token);
      setViewMode('reset_password'); // Redirects straight to reset form canvas
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (viewMode === 'login') {
      try {
        const res = await API.post('/auth/login', { email, password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user_name', res.data.user.name);
        localStorage.setItem('user_email', res.data.user.email);
        localStorage.setItem('company_group', res.data.user.companyGroup);
        window.location.href = '/dashboard';
      } catch (error) {
        alert('Login failed. Please check your email and password credentials.');
      }
    } 
    else if (viewMode === 'register_individual') {
      try {
        await API.post('/auth/register', { name, email, password, companyGroup: 'individual' });
        alert('Individual account created successfully! You can now sign in.');
        setViewMode('login');
      } catch (error) {
        alert(error.response?.data || 'Individual registration execution failed.');
      }
    } 
    else if (viewMode === 'join_company') {
      try {
        await API.post('/auth/register', { name, email, password, companyGroup, secretPhrase });
        alert(`Successfully joined the workspace group: ${companyGroup}! You can now sign in.`);
        setViewMode('login');
      } catch (error) {
        alert(error.response?.data || 'Failed to align corporate joining parameters.');
      }
    }
    else if (viewMode === 'forgot_password') {
      try {
        // Dispatches recovery instructions directly to backend models
        const res = await API.post('/auth/forgot-password', { email });
        alert(res.data || 'A secure password recovery reset link has been compiled. Check your terminal log window console!');
        setViewMode('login');
      } catch (error) {
        alert(error.response?.data || 'No profile allocation match discovered for that email.');
      }
    }
    else if (viewMode === 'reset_password') {
      if (newPassword !== confirmNewPassword) {
        alert("Validation error: Passwords do not match.");
        return;
      }
      try {
        const res = await API.post('/auth/reset-password-confirm', { token: resetToken, newPassword });
        alert(res.data.message || 'Success! Credentials re-encrypted successfully. Redirecting to login access panel.');
        window.location.href = '/'; // Routes user safely back home
      } catch (error) {
        alert(error.response?.data || 'Verification signature token link has expired or is invalid.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 font-sans text-xs select-none">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md m-4 border border-slate-100">
        <h1 className="text-4xl font-black mb-1 text-slate-900 tracking-tight">NovaCRM</h1>
        
        <p className="text-slate-400 text-sm mb-6 font-semibold">
          {viewMode === 'login' && 'Sign into your corporate or individual workspace.'}
          {viewMode === 'register_individual' && 'Initialize your solo individual workspace developer account.'}
          {viewMode === 'join_company' && 'Join your secure company group network environment.'}
          {viewMode === 'forgot_password' && 'Input email parameters to pull password link signatures.'}
          {viewMode === 'reset_password' && 'Enter your brand new secret account password.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* USER NAME DISPLAYS FOR FRESH SIGNUPS */}
          {(viewMode === 'register_individual' || viewMode === 'join_company') && (
            <input type="text" placeholder="Your Full Name" onChange={(e) => setName(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm focus:border-blue-500" required />
          )}

          {/* BASIC EMAIL / PASSWORD FIELDS (HIDDEN FOR RESET PASSWORD SELECTIONS) */}
          {viewMode !== 'reset_password' && (
            <input type="email" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm focus:border-blue-500" required />
          )}
          
          {(viewMode === 'login' || viewMode === 'register_individual' || viewMode === 'join_company') && (
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm focus:border-blue-500" required />
          )}

          {/* CORPORATE ACCESS VERIFICATION CHANNELS */}
          {viewMode === 'join_company' && (
            <>
              <div className="h-px bg-slate-200 my-2" />
              <input type="text" placeholder="Target Company Name (e.g. Nike)" onChange={(e) => setCompanyGroup(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm font-bold focus:border-blue-500" required />
              <input type="password" placeholder="Company Secret Joining Passphrase" onChange={(e) => setSecretPhrase(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm focus:border-blue-500 font-bold" required />
            </>
          )}

          {/* RESET PASSWORD ACTION BLOCK WRITING FIELDS */}
          {viewMode === 'reset_password' && (
            <>
              <input type="password" placeholder="Create Your Fresh Password" onChange={(e) => setNewPassword(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm focus:border-blue-500" required />
              <input type="password" placeholder="Re-Type Fresh Password" onChange={(e) => setConfirmNewPassword(e.target.value)} className="w-full p-4 rounded-2xl border border-slate-200 outline-none text-sm focus:border-blue-500" required />
            </>
          )}

          {/* SUBMISSION DISPATCH LOGIC BUTTON */}
          <button type="submit" className="w-full p-4 rounded-2xl bg-blue-600 text-white font-black cursor-pointer hover:bg-blue-700 transition shadow-md text-sm tracking-wide mt-2">
            {viewMode === 'login' && 'Secure Login Access'}
            {viewMode === 'register_individual' && 'Register Solo Profile'}
            {viewMode === 'join_company' && 'Verify & Join Workspace Team'}
            {viewMode === 'forgot_password' && 'Request Recovery Link'}
            {viewMode === 'reset_password' && 'Confirm New Credentials'}
          </button>
        </form>

        {/* ================= CLK-TO-OPEN RECOVERY ROUTING CONTROLS ================= */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col space-y-3 text-center font-bold">
          {viewMode === 'login' && (
            <button 
              onClick={() => setViewMode('forgot_password')} 
              className="text-xs text-red-500 hover:text-red-600 hover:underline cursor-pointer transition select-none"
            >
              🔒 Forgot Your Password? Click Here to Recover
            </button>
          )}

          {viewMode !== 'login' && (
            <button onClick={() => setViewMode('login')} className="text-xs text-blue-600 hover:underline cursor-pointer">
              ← Already registered or recovered? Log In here
            </button>
          )}

          {viewMode === 'login' && (
            <>
              <button onClick={() => setViewMode('register_individual')} className="text-xs text-slate-500 font-semibold hover:text-blue-600 cursor-pointer">Need a solo profile? <span className="font-black text-blue-600">Register as an Individual</span></button>
              <button onClick={() => setViewMode('join_company')} className="text-xs text-slate-500 font-semibold hover:text-blue-600 cursor-pointer">Belong to a team? <span className="font-black text-blue-600">Join a Company Workspace</span></button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
