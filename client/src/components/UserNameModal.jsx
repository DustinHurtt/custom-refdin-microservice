import React, { useState } from 'react';

function UserNameModal({ onSubmit }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    
    if (!trimmed) {
      setError('Please enter your name');
      return;
    }
    
    if (trimmed.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    
    onSubmit(trimmed);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>🌴 Welcome to Miami Beach Listings!</h2>
          <p>Let's get started - what's your name?</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="userName">Your Name:</label>
            <input
              type="text"
              id="userName"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="Enter your name..."
              autoFocus
              className={error ? 'error' : ''}
            />
            {error && <span className="error-message">{error}</span>}
          </div>
          
          <button type="submit" className="btn-primary">
            Let's Go! 🚀
          </button>
        </form>
        
        <div className="modal-footer">
          <p className="note">
            No password needed - just your name so we know who added what! 😊
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserNameModal;

