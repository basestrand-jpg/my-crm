import { useState, useEffect, useRef } from 'react';

export default function TeamChatSection() {
  const myName = localStorage.getItem('user_name') || 'Team Member';
  const myCompany = localStorage.getItem('company_group') || 'individual';

  // 1. DYNAMIC DATA STRUCTURE MODULES FOR DIRECTORIES & EMPLOYEE LOGS
  const [channels, setChannels] = useState([
    { id: 'public', name: '📢 Company Announcement Board', type: 'public' },
    { id: 'leads_room', name: '📂 High-Value Sales Leads Discussion', type: 'file_room' },
    { id: 'strategy_room', name: '📂 Q3 Scale Operations Strategy', type: 'file_room' }
  ]);

  const [employees, setEmployees] = useState([
    { id: 'emp_1', name: 'Jacques (Admin Lead)', email: 'admin@novacrm.com', status: 'Online' },
    { id: 'emp_2', name: 'Wanda (Sales Executive)', email: 'wanda@novacrm.com', status: 'In a meeting' },
    { id: 'emp_3', name: 'John Doe (Account Agent)', email: 'john@novacrm.com', status: 'Offline' }
  ]);

  // Comprehensive historical message database matrix partitioned by chat channel target IDs
  const [messagesDatabase, setMessagesDatabase] = useState({
    'public': [
      { sender: 'Jacques (Admin Lead)', message: 'Welcome everyone to the synchronized company group space communication room!' }
    ],
    'leads_room': [
      { sender: 'Wanda (Sales Executive)', message: 'Has anyone reached out to Cyberdyne Systems regarding their enterprise cloud quotation data?' }
    ],
    'emp_2': [
      { sender: 'Wanda (Sales Executive)', message: 'Hey! Let me know when you are free to discuss our next project valuation pricing.' }
    ]
  });

  // Active Chat Focus State Toggles
  const [activeTargetId, setActiveTargetId] = useState('public');
  const [activeTargetName, setActiveTargetName] = useState('📢 Company Announcement Board');

  const [chatMessageInput, setChatMessageInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messagesDatabase, activeTargetId]);

  // ACTION: Adds a fresh chat file discussion channel folder thread matrix on click
  const handleCreateNewChannel = () => {
    const channelTitle = prompt("Enter a label handle for your fresh project/file discussion room:");
    if (!channelTitle || !channelTitle.trim()) return;
    const newChanId = 'chan_' + Date.now();
    setChannels([...channels, { id: newChanId, name: `📂 ${channelTitle.trim()}`, type: 'file_room' }]);
    setActiveTargetId(newChanId);
    setActiveTargetName(`📂 ${channelTitle.trim()}`);
  };

  // ACTION: Handles message submittals and stores them securely inside target parameters maps
  const handleSendMessageSubmit = (e) => {
    e.preventDefault();
    if (!chatMessageInput.trim()) return;

    const currentChannelMessages = messagesDatabase[activeTargetId] || [];
    const freshMessageObject = {
      sender: myName,
      message: chatMessageInput.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessagesDatabase({
      ...messagesDatabase,
      [activeTargetId]: [...currentChannelMessages, freshMessageObject]
    });

    setChatMessageInput('');
  };

  const activeMessagesFeedList = messagesDatabase[activeTargetId] || [];

  return (
    <div className="flex-1 grid grid-cols-4 gap-6 bg-white rounded-3xl border shadow-sm p-6 overflow-hidden h-full text-xs font-semibold select-none">
      
      {/* ================= COLUMN 1: SHARED CHANNELS & INDIVIDUAL EMPLOYEE DIRECTORY ================= */}
      <div className="border-r pr-4 border-slate-100 flex flex-col justify-between overflow-hidden h-full">
        <div className="space-y-6 overflow-y-auto max-h-[75vh] pr-1">
          
          {/* Section A: Corporate Shared Folders/Rooms Channels Matrix */}
          <div>
            <div className="flex items-center justify-between mb-3 border-b pb-1.5 shrink-0">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Company Spaces</span>
              <button 
                onClick={handleCreateNewChannel} 
                className="text-[10px] font-black text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md cursor-pointer border border-blue-200"
              >
                + New Room
              </button>
            </div>
            <div className="space-y-1">
              {channels.map(chan => (
                <div 
                  key={chan.id} 
                  onClick={() => { setActiveTargetId(chan.id); setActiveTargetName(chan.name); }}
                  className={`p-3 rounded-xl cursor-pointer transition truncate ${activeTargetId === chan.id ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {chan.name}
                </div>
              ))}
            </div>
          </div>

          {/* Section B: CLICKABLE INDIVIDUAL EMPLOYEE ONE-ON-ONE CHAT DIRECTORY LIST */}
          <div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block mb-3 border-b pb-1.5">Direct Team Messages</span>
            <div className="space-y-1">
              {employees.map(emp => {
                // Skips listing yourself in the direct messages roster array list
                if (emp.name === myName) return null;
                
                return (
                  <div 
                    key={emp.id} 
                    onClick={() => { setActiveTargetId(emp.id); setActiveTargetName(`👤 One-on-One: ${emp.name}`); }}
                    className={`p-3 rounded-xl cursor-pointer transition flex items-center justify-between group ${activeTargetId === emp.id ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <div className="flex flex-col min-w-0 flex-1 pr-2">
                      <span className="truncate">👤 {emp.name}</span>
                      <span className="text-[9px] text-slate-400 font-normal truncate mt-0.5">{emp.status}</span>
                    </div>
                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${emp.status === 'Online' ? 'bg-emerald-500 animate-pulse' : emp.status === 'Offline' ? 'bg-slate-300' : 'bg-amber-400'}`} />
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        <div className="text-[9px] font-black text-slate-400 uppercase tracking-wider pt-3 border-t border-slate-100 shrink-0">
          Network Node: Isolated Secure Tunnel
        </div>
      </div>

      {/* ================= COLUMN 2, 3, & 4: ADVANCED ACTIVE CONVERSATION MESSAGING STREAM ================= */}
      <div className="col-span-3 flex flex-col overflow-hidden h-full justify-between bg-slate-50/20 rounded-2xl border border-slate-100 shadow-2xs">
        
        {/* Chat Feed Header Bar Title Indicators */}
        <div className="p-4 border-b bg-white flex items-center justify-between shrink-0">
          <div>
            <h4 className="font-black text-slate-900 text-sm tracking-tight">{activeTargetName}</h4>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5 uppercase tracking-wider">Workspace Security Group: <span className="text-blue-500 font-black">{myCompany}</span></p>
          </div>
          <span className="h-2 w-2 rounded-full bg-emerald-500 block"></span>
        </div>

        {/* Scrollable Message History Dialogue Bubble Streams Canvas */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {activeMessagesFeedList.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-slate-300 font-medium py-16 text-center select-none">
              <span className="text-3xl block mb-1.5">💬</span>
              This channel pipeline is secure. <br /> Type a text message below to initialize internal group chat logs streams.
            </div>
          ) : (
            activeMessagesFeedList.map((msg, idx) => {
              const isMe = msg.sender === myName;

              return (
                <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1 px-1">{msg.sender}</span>
                  <div className={`p-3.5 max-w-md rounded-2xl text-sm shadow-2xs font-medium leading-relaxed ${isMe ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-500/10' : 'bg-white border text-slate-800 rounded-tl-none'}`}>
                    <p>{msg.message}</p>
                    {msg.timestamp && (
                      <span className={`text-[8px] font-bold uppercase tracking-wider block mt-1.5 text-right ${isMe ? 'text-blue-100' : 'text-slate-400'}`}>{msg.timestamp}</span>
                    )}
                  </div>
                </div>
              );
            })
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Messaging Input Delivery Dispatcher Footer Panel */}
        <form onSubmit={handleSendMessageSubmit} className="p-4 border-t bg-white flex items-center space-x-3 shrink-0">
          <input 
            type="text" 
            value={chatMessageInput} 
            onChange={(e) => setChatMessageInput(e.target.value)} 
            placeholder={`Message channel space room tier...`} 
            className="flex-1 p-4 rounded-xl border border-slate-200 bg-slate-50/10 outline-none text-sm font-medium focus:border-blue-500 focus:bg-white transition" 
            required 
          />
          <button type="submit" className="p-4 bg-blue-600 text-white font-black px-6 rounded-xl text-sm hover:bg-blue-700 transition cursor-pointer shadow-xs">
            Send Message
          </button>
        </form>

      </div>

    </div>
  );
}
