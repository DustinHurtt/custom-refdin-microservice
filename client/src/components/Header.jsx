import React from 'react';

function Header({ userName }) {
  return (
    <header className="app-header">
      <h1>🌴 Miami Beach Redfin Listings 🌴</h1>
      <p className="subtitle">South Beach Style • Collaborative Property Finder</p>
      {userName && (
        <div className="user-greeting">
          Welcome, <strong>{userName}</strong>! 👋
        </div>
      )}
      <div className="miami-accent"></div>
    </header>
  );
}

export default Header;

