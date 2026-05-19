import { useState } from 'react';

export default function ProductsSection({ currentSymbol, currentRate }) {
  // Local catalog tracking memory array rows
  const [items, setItems] = useState([
    { id: '1', type: 'Product', name: 'SaaS Platform License', description: 'Cloud activation core software keys.', price: 1500, image: null },
    { id: '2', type: 'Service', name: 'Strategic Implementation Consultation', description: 'Custom infrastructure design hours.', price: 250, image: null }
  ]);

  const [isOpen, setIsOpen] = useState(false);
  const [formType, setFormType] = useState('Product'); 
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  // INLINE PRICE EDITING STATES
  const [editingItemId, setEditingItemId] = useState(null);
  const [editingPriceText, setEditingPriceText] = useState('');

  // NEW INTERACTIVE STATES: Handles inline text editing modes on the cards
  const [editingTextId, setEditingTextId] = useState(null);
  const [editingNameText, setEditingNameText] = useState('');
  const [editingDescriptionText, setEditingDescriptionText] = useState('');

  const handleImageFileChange = (e) => {
    const file = e.target.files;
    if (file) {
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const handleInlineImageUpdate = (e, itemId) => {
    const file = e.target.files;
    if (!file) return;

    const freshImageUrl = URL.createObjectURL(file);
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        return { ...item, image: freshImageUrl };
      }
      return item;
    });
    setItems(updatedItems);
  };

  const startEditingPrice = (item) => {
    setEditingItemId(item.id);
    setEditingPriceText(Math.round(item.price * currentRate).toString());
  };

  const saveInlinePrice = (itemId) => {
    const updatedPriceInUSD = Number(editingPriceText) / currentRate; 
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        return { ...item, price: updatedPriceInUSD || 0 };
      }
      return item;
    });
    setItems(updatedItems);
    setEditingItemId(null); 
  };

  // NEW METHOD: Triggers text input conversion views for titles and summaries
  const startEditingText = (item) => {
    setEditingTextId(item.id);
    setEditingNameText(item.name);
    setEditingDescriptionText(item.description);
  };

  // NEW METHOD: Saves updated wording choices securely to structural memory layers
  const saveInlineText = (itemId) => {
    if (!editingNameText.trim()) return;
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        return { ...item, name: editingNameText, description: editingDescriptionText };
      }
      return item;
    });
    setItems(updatedItems);
    setEditingTextId(null); // Closes text editor inputs layout view
  };

  const handleOpenForm = (type) => {
    setFormType(type);
    setIsOpen(true);
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    const newItem = {
      id: 'item_' + Date.now(),
      type: formType,
      name: name,
      description: description,
      price: Number(price) / currentRate,
      image: imagePreview
    };

    setItems([...items, newItem]);
    setName(''); setPrice(''); setDescription(''); setImagePreview(null);
    setIsOpen(false);
  };

  const handleDeleteItem = (idToDelete) => {
    if (confirm(`Are you sure you want to remove this catalog item?`)) {
      setItems(items.filter(item => item.id !== idToDelete));
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white rounded-3xl border border-slate-100 p-8 shadow-sm overflow-hidden h-full select-none">
      
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <h3 className="text-xl font-black text-slate-900 tracking-tight">Inventory & Service Catalog</h3>
        <div className="flex space-x-3">
          <button onClick={() => handleOpenForm('Product')} className="px-4 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-blue-700 cursor-pointer transition">+ Add Product Line</button>
          <button onClick={() => handleOpenForm('Service')} className="px-4 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-indigo-700 cursor-pointer transition">+ Add Service</button>
        </div>
      </div>

      {/* CATALOG DATA CARDS GRID SCROLLER CONTAINER */}
      <div className="flex-1 overflow-y-auto pr-1">
        {items.length === 0 ? (
          <p className="text-center text-slate-400 font-medium py-12 text-xs">No entries cataloged inside your inventory workspace.</p>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.id} className="border border-slate-200 p-5 rounded-2xl bg-slate-50/50 relative hover:border-slate-300 transition group flex flex-col justify-between min-h-[350px]">
                
                {/* ACTION HOVER BADGES */}
                <div className="absolute top-3 right-3 flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition z-10">
                  {editingTextId !== item.id && (
                    <button onClick={() => startEditingText(item)} className="text-[11px] font-bold text-slate-700 bg-white hover:bg-slate-50 border shadow-xs rounded-lg p-1.5 cursor-pointer transition">✏️ Edit Words</button>
                  )}
                  <label className="text-[11px] font-bold text-slate-700 bg-white hover:bg-slate-50 border shadow-xs rounded-lg p-1.5 cursor-pointer transition">
                    📷 Image
                    <input type="file" accept="image/*" onChange={(e) => handleInlineImageUpdate(e, item.id)} className="hidden" />
                  </label>
                  <button onClick={() => handleDeleteItem(item.id)} className="text-[11px] font-bold text-red-600 bg-white hover:bg-red-50 border shadow-xs rounded-lg p-1.5 cursor-pointer transition">✕ Delete</button>
                </div>

                <div>
                  {/* LOCAL IMAGE CANVAS RENDERS */}
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-28 object-cover rounded-xl mb-3 border bg-white shadow-xs" />
                  ) : (
                    <div className="w-full h-28 rounded-xl bg-slate-200 border border-dashed border-slate-300 mb-3 flex items-center justify-center text-slate-400 font-bold text-xs">
                      {item.type === 'Product' ? '📦 No Product Image' : '🛠️ Service Line'}
                    </div>
                  )}

                  <span className={`px-2 py-0.5 text-[9px] font-black rounded-md uppercase tracking-wider ${item.type === 'Product' ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700'}`}>
                    {item.type}
                  </span>

                  {/* DYNAMIC WORD EDITOR BLOCKS LAYER INJECTORS */}
                  {editingTextId === item.id ? (
                    <div className="mt-2 space-y-2 bg-white border p-3 rounded-xl shadow-xs">
                      <div>
                        <label className="text-[9px] font-black text-slate-400 uppercase">Item Title</label>
                        <input type="text" value={editingNameText} onChange={(e) => setEditingNameText(e.target.value)} className="w-full p-2 border rounded-lg text-xs font-bold bg-slate-50 outline-none focus:border-blue-500" />
                      </div>
                      <div>
                        <label className="text-[9px] font-black text-slate-400 uppercase">Description Summary</label>
                        <textarea value={editingDescriptionText} onChange={(e) => setEditingDescriptionText(e.target.value)} className="w-full p-2 h-14 border rounded-lg text-xs font-medium bg-slate-50 outline-none focus:border-blue-500 resize-none" />
                      </div>
                      <div className="flex space-x-2 pt-1">
                        <button type="button" onClick={() => setEditingTextId(null)} className="flex-1 p-1.5 bg-slate-100 font-bold text-slate-500 rounded-lg text-[10px] cursor-pointer">Cancel</button>
                        <button type="button" onClick={() => saveInlineText(item.id)} className="flex-1 p-1.5 bg-blue-600 font-bold text-white rounded-lg text-[10px] cursor-pointer shadow-xs">Save Words</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h4 className="font-black text-slate-900 text-base mt-1.5 leading-tight">{item.name}</h4>
                      <p className="text-slate-400 text-xs mt-1 mb-4 font-medium leading-relaxed italic">{item.description || 'No description summary data logged.'}</p>
                    </>
                  )}
                </div>

                {/* INTERACTIVE PRICE CELL EDITING BLOCK */}
                <div className="border-t pt-2 mt-2 border-slate-200/60 flex items-center shrink-0">
                  {editingItemId === item.id ? (
                    <div className="flex items-center space-x-1.5 w-full">
                      <span className="font-bold text-slate-400 text-sm">{currentSymbol}</span>
                      <input type="number" value={editingPriceText} onChange={(e) => setEditingPriceText(e.target.value)} className="p-1 border rounded-lg text-xs w-24 outline-none focus:border-emerald-500 font-bold bg-white" autoFocus />
                      <button onClick={() => saveInlinePrice(item.id)} className="p-1 bg-emerald-500 text-white rounded-lg text-[10px] font-black cursor-pointer px-2 shadow-xs">Save</button>
                    </div>
                  ) : (
                    <div onClick={() => startEditingPrice(item)} className="text-base font-black text-emerald-600 cursor-pointer hover:bg-emerald-50/70 px-2 py-1 rounded-lg border border-transparent hover:border-dashed hover:border-emerald-300 transition flex items-center space-x-1" title="Click price to edit">
                      <span>{currentSymbol}{Math.round(item.price * currentRate).toLocaleString()}</span>
                      <span className="text-[10px] text-slate-400 font-normal">✏️ Rate</span>
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* POPUP ENTRY WINDOW DIALOG DRAWER */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md m-4">
            <h2 className="text-2xl font-black text-slate-900 mb-1">Log New {formType}</h2>
            <form onSubmit={handleAddItem} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">{formType} Title Handle</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={`e.g. Premium Core ${formType}`} className="w-full p-3.5 rounded-xl border border-slate-200 outline-none text-sm font-semibold" required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Unit Valuation Base Cost ({currentSymbol})</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 850" className="w-full p-3.5 rounded-xl border border-slate-200 outline-none text-sm font-black" required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Catalog Image Attachment File (.jpg / .png)</label>
                <input type="file" accept="image/*" onChange={handleImageFileChange} className="w-full text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-slate-900 file:text-white" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Operational Summary Scope Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What does this catalog component address?" className="w-full p-3.5 h-16 rounded-xl border border-slate-200 outline-none text-sm resize-none" />
              </div>
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setIsOpen(false)} className="flex-1 p-3.5 bg-slate-100 rounded-xl font-bold text-slate-600 text-xs cursor-pointer">Cancel</button>
                <button type="submit" className="flex-1 p-3.5 bg-blue-600 font-bold text-white text-xs rounded-xl cursor-pointer shadow-xs">Add Catalog Line</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
