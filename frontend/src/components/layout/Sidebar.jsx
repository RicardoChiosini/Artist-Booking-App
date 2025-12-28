import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaSearch, FaList, FaUser, FaCog } from 'react-icons/fa';
import '../../styles/components/Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { path: '/', label: 'Início', icon: <FaHome /> },
    { path: '/search', label: 'Buscar', icon: <FaSearch /> },
    { path: '/bookings', label: 'Reservas', icon: <FaList /> },
    { path: '/profile', label: 'Perfil', icon: <FaUser /> },
    { path: '/settings', label: 'Configurações', icon: <FaCog /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Menu</h2>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            <FaUser />
          </div>
          <div className="user-details">
            <span className="user-name">Usuário Convidado</span>
            <span className="user-role">Visualizador</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;