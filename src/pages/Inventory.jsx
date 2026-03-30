import React, { useState } from 'react';
import { Search, ScanBarcode, Minus, Plus, ChevronLeft, UserCircle } from 'lucide-react';
import './Inventory.css';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  
  const [items, setItems] = useState([
    { id: 1, name: '1/2 inch Copper Coupling', status: 'In Stock', quantity: 45, image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=120&h=120&fit=crop' },
    { id: 2, name: 'PVC P-Trap', status: 'Low Stock - 2 left', quantity: 2, image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=120&h=120&fit=crop', alert: true },
    { id: 3, name: 'Adjustable Wrench', status: 'In Stock', quantity: 1, image: '/assets/adjustable_wrench.png' },
    { id: 4, name: 'Garbage Disposal Unit', status: 'In Stock', quantity: 3, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=120&h=120&fit=crop' },
  ]);

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ));
  };

  const filters = ['All', 'Pipes', 'Fittings', 'Tools', 'Disposals'];

  return (
    <div className="inventory-page animate-fade-in">
      <header className="inventory-nav-header">
        <div className="header-top-row">
          <ChevronLeft size={28} color="white" strokeWidth={2.5} />
          <h2>Van Inventory Management</h2>
          <UserCircle size={32} color="white" />
        </div>
        <div className="inventory-search-wrap">
          <div className="search-pill">
            <Search size={22} color="#999" />
            <input 
              type="text" 
              placeholder="Search parts or scan barcode" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <ScanBarcode size={22} color="var(--primary-blue)" />
          </div>
        </div>
      </header>

      <div className="chips-container">
        {filters.map(filter => (
          <button 
            key={filter} 
            className={`inventory-chip ${activeFilter === filter ? 'chip-active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="inventory-content-list">
        {items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())).map(item => (
          <div key={item.id} className="inventory-row">
             <div className="inventory-thumb">
               <img src={item.image} alt={item.name} />
             </div>
             <div className="inventory-info-block">
                <h3 className="inventory-item-name">{item.name}</h3>
                <span className={`inventory-status-pill ${item.alert ? 'status-low' : 'status-ok'}`}>
                   {item.status}
                </span>
                <div className="inventory-qty-panel">
                   <button className="qty-action-btn" onClick={() => updateQuantity(item.id, -1)}>
                     <Minus size={18} />
                   </button>
                   <span className="qty-number">{item.quantity}</span>
                   <button className="qty-action-btn" onClick={() => updateQuantity(item.id, 1)}>
                     <Plus size={18} />
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>

      <div className="inventory-floating-btn">
        <button className="full-blue-btn">
          Restock Request
        </button>
      </div>
    </div>
  );
};

export default Inventory;
