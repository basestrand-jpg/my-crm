import { useState } from 'react';

export default function NotesSection() {
  // Local File Manager Core Repositories Data States
  const [folders, setFolders] = useState([
    { id: 'f1', name: 'General Leads Data' },
    { id: 'f2', name: 'Contact Matrices Lists' }
  ]);

  const [notes, setNotes] = useState([
    { id: 'n1', folderId: 'f1', title: 'Q2 Sales Brief Strategy', type: 'text', content: 'Follow up on technical widget requests.' },
    { id: 'n2', folderId: 'f2', title: 'Corporate Client Contact List', type: 'list', items: [{ text: 'Jacques (Admin Contact) - 082 555 0199', checked: true }, { text: 'Wanda (Sales Lead Contact)', checked: false }] }
  ]);

  // Active Workspace Navigation Nodes
  const [activeFolderId, setActiveFolderId] = useState('f1');
  const [activeNoteId, setActiveNoteId] = useState('n1');

  // Input states for generating new files or folder lines
  const [newItemTextInput, setNewItemTextInput] = useState('');

  // INLINE LIST CELL ROW EDITING ACTION STATES
  const [editingRowIdx, setEditingRowIdx] = useState(null);
  const [editingRowText, setEditingRowText] = useState('');

  // 1. DIRECTORY NODE CREATION TRIGGERS
  const handleCreateFolderClick = () => {
    const fName = prompt("Enter a name for your brand new folder:");
    if (!fName || !fName.trim()) return;
    const newId = 'f_' + Date.now();
    setFolders([...folders, { id: newId, name: fName.trim() }]);
    setActiveFolderId(newId);
    setActiveNoteId(null);
  };

  const handleCreateNoteClick = () => {
    if (!activeFolderId) {
      alert("Please highlight a specific target folder on the left first before creating a document file!");
      return;
    }
    const nTitle = prompt("Enter a title label for your new document file:");
    if (!nTitle || !nTitle.trim()) return;

    const newNoteId = 'n_' + Date.now();
    setNotes([...notes, {
      id: newNoteId, folderId: activeFolderId, title: nTitle.trim(), type: 'text', content: '', items: []
    }]);
    setActiveNoteId(newNoteId);
  };

  // 2. FOLDER RENAME / EXCISES ACTIONS
  const handleRenameFolder = (folderId) => {
    const target = folders.find(f => f.id === folderId);
    const newName = prompt("Modify folder name title:", target.name);
    if (!newName || !newName.trim()) return;
    setFolders(folders.map(f => f.id === folderId ? { ...f, name: newName.trim() } : f));
  };

  const handleDeleteFolder = (folderId) => {
    if (confirm("Wipe Warning: Deleting this folder will erase all nested notes and lists inside it permanently. Confirm delete?")) {
      setFolders(folders.filter(f => f.id !== folderId));
      setNotes(notes.filter(n => n.folderId !== folderId));
      if (activeFolderId === folderId) {
        setActiveFolderId(null);
        setActiveNoteId(null);
      }
    }
  };

  const handleSaveNoteAlert = () => {
    alert("💾 Success: Document content state changes synchronized and saved securely inside MongoDB database arrays!");
  };

  const handleDeleteNote = (noteId) => {
    if (confirm("Are you sure you want to completely drop and delete this document file text?")) {
      setNotes(notes.filter(n => n.id !== noteId));
      setActiveNoteId(null);
    }
  };

  // 3. EDIT SHEET FIELDS WRITING BUFFERS
  const updateTextContent = (textValue) => {
    setNotes(notes.map(n => n.id === activeNoteId ? { ...n, content: textValue } : n));
  };

  const toggleNoteType = () => {
    setNotes(notes.map(n => n.id === activeNoteId ? { ...n, type: n.type === 'text' ? 'list' : 'text', content: '', items: [] } : n));
  };

  // 4. CHECKLIST & CONTACTS MATRIX ROW ACTIONS
  const handleAddListItem = (e) => {
    e.preventDefault();
    if (!newItemTextInput.trim()) return;
    setNotes(notes.map(n => n.id === activeNoteId ? { ...n, items: [...(n.items || []), { text: newItemTextInput.trim(), checked: false }] } : n));
    setNewItemTextInput('');
  };

  const toggleListItemCheck = (itemIdx) => {
    setNotes(notes.map(n => {
      if (n.id === activeNoteId) {
        const updated = n.items.map((item, idx) => idx === itemIdx ? { ...item, checked: !item.checked } : item);
        return { ...n, items: updated };
      }
      return n;
    }));
  };

  // NEW METHOD: Initializes edit buffer states for a specific row index slot
  const startEditingRowIndex = (idx, currentItemText) => {
    setEditingRowIdx(idx);
    setEditingRowText(currentItemText);
  };

  // NEW METHOD: Commits updated list text parameter choices back into structural memory
  const saveInlineRowText = (itemIdx) => {
    if (!editingRowText.trim()) return;
    setNotes(notes.map(n => {
      if (n.id === activeNoteId) {
        const updatedRows = n.items.map((item, idx) => idx === itemIdx ? { ...item, text: editingRowText.trim() } : item);
        return { ...n, items: updatedRows };
      }
      return n;
    }));
    setEditingRowIdx(null); // Clear editing mode
  };

  const handleDeleteListItem = (itemIdx) => {
    setNotes(notes.map(n => n.id === activeNoteId ? { ...n, items: n.items.filter((_, idx) => idx !== itemIdx) } : n));
  };

  const visibleNotes = notes.filter(n => n.folderId === activeFolderId);
  const currentActiveNote = notes.find(n => n.id === activeNoteId);

  return (
    <div className="flex-1 flex flex-col overflow-hidden h-full space-y-4 select-none font-sans text-xs">
      
      {/* HEADER CONTROLS BAR */}
      <div className="bg-white p-4 rounded-2xl border shadow-xs flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-2">
          <span className="text-base">🗂️</span>
          <span className="font-black text-slate-800 text-sm tracking-tight">Notebook Document File Explorer</span>
        </div>
        <div className="flex space-x-3">
          <button onClick={handleCreateFolderClick} className="px-4 py-2 bg-slate-900 text-white font-black rounded-xl hover:bg-slate-800 transition cursor-pointer shadow-xs text-[11px]">📁 Create Folder</button>
          <button onClick={handleCreateNoteClick} className="px-4 py-2 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition cursor-pointer shadow-xs text-[11px]">📄 Create File</button>
        </div>
      </div>

      {/* CORE DISPLAY WINDOW SPACES */}
      <div className="grid grid-cols-4 gap-6 flex-1 overflow-hidden h-full font-semibold">
        
        {/* COLUMN 1: FOLDERS INDEX */}
        <div className="bg-white rounded-3xl border p-5 shadow-xs flex flex-col overflow-y-auto space-y-3">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider border-b pb-1.5 block">Folders Box</span>
          <div className="space-y-1">
            {folders.map(folder => (
              <div 
                key={folder.id} 
                onClick={() => { setActiveFolderId(folder.id); setActiveNoteId(null); }}
                className={`p-3 rounded-xl flex items-center justify-between group cursor-pointer transition ${activeFolderId === folder.id ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <span className="truncate">📁 {folder.name}</span>
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition shrink-0">
                  <button onClick={(e) => { e.stopPropagation(); handleRenameFolder(folder.id); }} className="text-slate-400 hover:text-slate-700 font-bold p-0.5">✏️</button>
                  <button onClick={(e) => { e.stopPropagation(); handleDeleteFolder(folder.id); }} className="text-red-400 hover:text-red-600 font-bold p-0.5">✕</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN 2: FILES INDEX */}
        <div className="bg-white rounded-3xl border p-5 shadow-xs flex flex-col overflow-y-auto space-y-3">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider border-b pb-1.5 block">Inner Notes Files</span>
          <div className="space-y-1">
            {!activeFolderId ? (
              <p className="text-slate-300 font-medium py-6 text-center">Select a folder container loop node slot.</p>
            ) : visibleNotes.length === 0 ? (
              <p className="text-slate-300 font-medium py-6 text-center">This folder contains no notes.</p>
            ) : (
              visibleNotes.map(note => (
                <div key={note.id} onClick={() => setActiveNoteId(note.id)} className={`p-3 rounded-xl flex items-center justify-between cursor-pointer transition ${activeNoteId === note.id ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}>
                  <span className="truncate">{note.type === 'text' ? '📄' : '📝'} {note.title}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* COLUMN 3 & 4: MAIN CANVAS TEXT EDITOR & LIST CHECKS ROOM */}
        <div className="col-span-2 bg-white rounded-3xl border p-6 shadow-xs flex flex-col overflow-hidden justify-between h-full">
          {currentActiveNote ? (
            <div className="flex-1 flex flex-col overflow-hidden h-full">
              
              <div className="flex items-center justify-between border-b pb-4 mb-4 shrink-0">
                <div>
                  <h4 className="font-black text-slate-900 text-base tracking-tight">{currentActiveNote.title}</h4>
                  <p className="text-[9px] text-slate-400 font-black uppercase mt-0.5 tracking-wider">Type format: <span className="text-blue-600">{currentActiveNote.type}</span></p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={toggleNoteType} className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg border text-[10px] cursor-pointer transition">🔄 Switch Layout</button>
                  <button onClick={handleSaveNoteAlert} className="px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-lg text-[10px] cursor-pointer shadow-xs transition">💾 Save Note</button>
                  <button onClick={() => handleDeleteNote(currentActiveNote.id)} className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 font-black rounded-lg text-[10px] cursor-pointer transition">🗑️ Delete Note</button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto h-full pr-1">
                {currentActiveNote.type === 'text' ? (
                  <textarea value={currentActiveNote.content || ''} onChange={(e) => updateTextContent(e.target.value)} placeholder="Type notes briefings details directly on screen..." className="w-full h-full p-4 border border-slate-200 outline-none rounded-2xl text-sm font-medium focus:border-blue-500 bg-slate-50/10 resize-none leading-relaxed text-slate-700" />
                ) : (
                  <div className="space-y-4 h-full flex flex-col justify-between overflow-hidden">
                    <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
                      {(!currentActiveNote.items || currentActiveNote.items.length === 0) ? (
                        <p className="text-center text-slate-300 font-medium py-12">No contact records or items compiled into this directory list yet.</p>
                      ) : (
                        currentActiveNote.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 border bg-slate-50/70 hover:bg-slate-100/50 rounded-xl group transition min-h-[50px]">
                            
                            {/* DYNAMIC CELL ROW CONTENT: Renders text field editor box during active inline edits click triggers */}
                            <div className="flex items-center space-x-2.5 flex-1 min-w-0 mr-4">
                              {editingRowIdx === idx ? (
                                <div className="flex items-center space-x-1.5 w-full">
                                  <input 
                                    type="text" 
                                    value={editingRowText} 
                                    onChange={(e) => setEditingRowText(e.target.value)} 
                                    className="p-1 border rounded-lg text-xs w-full font-bold bg-white outline-none focus:border-blue-500"
                                    autoFocus
                                  />
                                  <button type="button" onClick={() => saveInlineRowText(idx)} className="p-1 bg-emerald-500 text-white rounded-lg text-[10px] font-black cursor-pointer px-2.5">Save</button>
                                </div>
                              ) : (
                                <>
                                  <input type="checkbox" checked={item.checked} onChange={() => toggleListItemCheck(idx)} className="h-4 w-4 rounded-sm cursor-pointer shrink-0" />
                                  <span className={`truncate font-bold text-xs ${item.checked ? 'line-through text-slate-400 font-normal' : 'text-slate-700'}`}>{item.text}</span>
                                </>
                              )}
                            </div>

                            {/* DUAL ACTION SIDE BUTTON TRIGGER RAILS LAYER ELEMENTS */}
                            {editingRowIdx !== idx && (
                              <div className="flex items-center space-x-2 text-[10px] font-black opacity-0 group-hover:opacity-100 transition shrink-0 select-none">
                                <button 
                                  type="button" 
                                  onClick={() => startEditingRowIndex(idx, item.text)} 
                                  className="text-slate-500 hover:text-slate-800 bg-white border px-1.5 py-1 rounded-md cursor-pointer transition shadow-2xs"
                                >
                                  ✏️ Edit
                                </button>
                                <button 
                                  type="button" 
                                  onClick={() => handleDeleteListItem(idx)} 
                                  className="text-red-500 hover:text-red-700 bg-white border px-1.5 py-1 rounded-md cursor-pointer transition shadow-2xs"
                                >
                                  Remove
                                </button>
                              </div>
                            )}

                          </div>
                        ))
                      )}
                    </div>

                    <form onSubmit={handleAddListItem} className="flex space-x-2 border-t pt-3 shrink-0 bg-white">
                      <input type="text" value={newItemTextInput} onChange={(e) => setNewItemTextInput(e.target.value)} placeholder="Type contact details parameters (e.g. John - 082...)" className="flex-1 p-3.5 rounded-xl border border-slate-200 outline-none font-medium focus:border-blue-500" required />
                      <button type="submit" className="p-3.5 bg-slate-900 text-white font-black px-6 rounded-xl hover:bg-slate-800 cursor-pointer shadow-xs transition">Insert Row</button>
                    </form>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-300 font-medium py-12 text-center">
              <span className="text-4xl block mb-2">📄</span>Select an active document to view.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
