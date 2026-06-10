import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
  return (
    <header className="header glass">
      <div className="header-left">
        <button className="mobile-toggle" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', marginLeft: '1rem' }} className="search-bar">
          <Search size={18} style={{ position: 'absolute', left: '10px', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="form-input" 
            style={{ paddingLeft: '2.5rem', width: '250px', background: 'rgba(0,0,0,0.3)', border: 'none' }}
          />
        </div>
      </div>
      
      <div className="header-right">
        <button className="btn-icon" style={{ position: 'relative' }}>
          <Bell size={20} />
          <span style={{ 
            position: 'absolute', 
            top: '4px', 
            right: '6px', 
            width: '8px', 
            height: '8px', 
            background: 'var(--danger)', 
            borderRadius: '50%' 
          }}></span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">A</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Admin User</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
