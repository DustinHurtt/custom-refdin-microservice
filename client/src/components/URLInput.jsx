import React, { useState } from 'react';
import { addListing, deleteListing } from '../services/api';
import PDFGenerator from './PDFGenerator';

function URLInput({ 
  userName, 
  onGenerateStart, 
  onGenerateEnd, 
  onProgress, 
  onStatusUpdate, 
  onLog,
  listings,
  onListingsUpdate,
  setStatusCards
}) {
  const [newUrl, setNewUrl] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [pdfOptions, setPdfOptions] = useState({
    includeDesc: true,
    forceProxy: false
  });

  const handleAddListing = async (e) => {
    e.preventDefault();
    
    if (!newUrl.trim()) {
      onLog('Please enter a URL', 'error');
      return;
    }

    if (!newUrl.startsWith('https://www.redfin.com/')) {
      onLog('Please enter a valid Redfin URL', 'error');
      return;
    }

    setIsAdding(true);
    onLog(`Adding listing: ${newUrl}`, 'info');

    try {
      const result = await addListing(newUrl, userName);
      
      if (result.success) {
        onLog(`✓ Added: ${result.listing.title || 'New listing'}`, 'success');
        onListingsUpdate([result.listing, ...listings]);
        setNewUrl('');
      }
    } catch (error) {
      if (error.response?.status === 409) {
        onLog('⚠️ This listing has already been added', 'error');
      } else {
        onLog(`Failed to add listing: ${error.message}`, 'error');
      }
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteListing = async (id, title) => {
    if (!window.confirm(`Remove "${title}"?`)) return;

    onLog(`Removing listing...`, 'info');
    
    try {
      await deleteListing(id);
      onLog(`✓ Removed: ${title}`, 'success');
      onListingsUpdate(listings.filter(l => l._id !== id));
    } catch (error) {
      onLog(`Failed to remove listing: ${error.message}`, 'error');
    }
  };

  return (
    <div className="url-input-section">
      <div className="section-header">
        <h3>📝 Add New Listing</h3>
      </div>

      <form onSubmit={handleAddListing} className="add-listing-form">
        <input
          type="text"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="Paste Redfin URL here... (e.g., https://www.redfin.com/FL/Miami-Beach/...)"
          disabled={isAdding}
          className="url-input"
        />
        <button 
          type="submit" 
          disabled={isAdding || !newUrl.trim()}
          className="btn-add"
        >
          {isAdding ? '⏳ Adding...' : '➕ Add Listing'}
        </button>
      </form>

      <div className="current-listings">
        <div className="section-header">
          <h3>📋 Current Listings ({listings.length})</h3>
        </div>

        {listings.length === 0 ? (
          <div className="empty-state">
            <p>No listings yet. Add your first one above! 👆</p>
          </div>
        ) : (
          <div className="listings-list">
            {listings.map((listing, index) => (
              <div key={listing._id} className="listing-item">
                <div className="listing-number">{index + 1}</div>
                <div className="listing-info">
                  <div className="listing-title">
                    {listing.title || 'Loading title...'}
                  </div>
                  <div className="listing-meta">
                    Added by <strong>{listing.addedBy}</strong> • 
                    {new Date(listing.addedAt).toLocaleDateString()}
                  </div>
                  <div className="listing-url">
                    <a href={listing.url} target="_blank" rel="noopener noreferrer">
                      View on Redfin →
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteListing(listing._id, listing.title)}
                  className="btn-delete"
                  title="Remove listing"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <PDFGenerator
        listings={listings}
        pdfOptions={pdfOptions}
        onOptionsChange={setPdfOptions}
        onGenerateStart={onGenerateStart}
        onGenerateEnd={onGenerateEnd}
        onProgress={onProgress}
        onStatusUpdate={onStatusUpdate}
        onLog={onLog}
        setStatusCards={setStatusCards}
      />
    </div>
  );
}

export default URLInput;

