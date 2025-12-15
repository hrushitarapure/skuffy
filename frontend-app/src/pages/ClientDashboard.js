import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const ClientDashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.role !== 'CLIENT') {
        navigate('/login');
      }
      setUser(parsedUser);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="client-dashboard">
      {/* Navbar */}
      <nav className="client-navbar">
        <div className="navbar-brand">
          <h2>Skuffy Client</h2>
        </div>
        <div className="navbar-menu">
          <span>Dashboard</span>
          <span>My Projects</span>
          <span>Find Freelancers</span>
          <span>Messages</span>
        </div>
        <div className="navbar-user">
          <span>{user.name}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome back, {user.name}! 👋</h1>
          <p>Manage your projects and hire talented student freelancers</p>
        </div>

        {/* Quick Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>0</h3>
            <p>Active Projects</p>
          </div>
          <div className="stat-card">
            <h3>0</h3>
            <p>Proposals Received</p>
          </div>
          <div className="stat-card">
            <h3>0</h3>
            <p>Hired Freelancers</p>
          </div>
          <div className="stat-card">
            <h3>₹0</h3>
            <p>Total Spent</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-section">
          <button className="btn-primary">
            + Post New Project
          </button>
          <button className="btn-secondary">
            Browse Freelancers
          </button>
        </div>

        {/* Recent Projects */}
        <div className="recent-projects">
          <h2>My Posted Projects</h2>
          <div className="empty-state">
            <p>📋 No projects posted yet</p>
            <p>Start by posting your first project to find talented students!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;