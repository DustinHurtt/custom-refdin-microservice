import React from 'react';

function StatusCards({ cards }) {
  return (
    <div className="status-cards">
      {cards.map((card, index) => (
        <div key={index} className={`status-card ${card.status || 'pending'}`}>
          <h3>{card.title || `Listing ${index + 1}`}</h3>
          <div className="url">{card.url}</div>
          {card.message && (
            <div className="status-message">{card.message}</div>
          )}
          {card.image && (
            <div className="status-preview">
              <img src={card.image} alt="Preview" />
            </div>
          )}
          <span className={`status-badge ${card.status || 'pending'}`}>
            {card.status === 'success' ? '✓ Complete' : 
             card.status === 'error' ? '✗ Failed' : 
             card.status === 'working' ? 'Working...' : 
             'Pending'}
          </span>
        </div>
      ))}
    </div>
  );
}

export default StatusCards;

