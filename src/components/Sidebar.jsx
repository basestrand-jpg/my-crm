export default function Sidebar({ currentTab, setCurrentTab, customersCount = 0 }) {
  const myCompany = localStorage.getItem('company_group') || 'local';
  const myRole = localStorage.getItem('user_role') || 'Admin';

  const menuItems = [
    { id: 'Dashboard', label: 'Dashboard Schedule' },
    { id: 'Customers', label: `Customers (${customersCount})` },
    { id: 'Products', label: 'Products & Services' },
    { id: 'Notes', label: 'Private Notebooks' }, // '(Free)' is completely gone from here!
    { id: 'Settings', label: '⚙️ Settings' },
    { id: 'TeamChat', label: '💬 Team Chat Channel' }
  ];

  return (
    <aside className="w-72 bg-slate-950 text-white p-6 flex flex-col justify-between select-none shadow-xl shrink-0 h-screen">
      <div>
        <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">NovaCRM</h1>
        
        <div className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-900/50 p-2.5 rounded-xl flex justify-between">
          <span>🏢 Room: <span className="text-blue-400">{myCompany}</span></span>
          <span className="text-slate-400 text-[10px] bg-slate-800 px-1.5 py-0.5 rounded-md">{myRole}</span>
        </div>

        <nav className="mt-6 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full text-left p-3 rounded-xl font-bold cursor-pointer text-xs transition ${
                currentTab === item.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'hover:bg-slate-900 text-slate-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <button 
        onClick={() => { localStorage.clear(); window.location.href = '/'; }} 
        className="w-full text-left p-2 rounded-xl text-xs text-red-400 font-bold hover:bg-red-950/10 transition cursor-pointer"
      >
        Log Out Session 🚪
      </button>
    </aside>
  );
}
