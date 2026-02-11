import React, { useState } from 'react';

function Instructions() {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="instructions">
      <div className="instructions-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>🏖️ How to Use This Tool</h3>
        <button className="toggle-btn">{isExpanded ? '▼' : '▶'}</button>
      </div>
      
      {isExpanded && (
        <>
          <ol>
            <li>
              <strong>Find listings on Redfin:</strong> Visit Redfin.com and browse Miami Beach properties
            </li>
            <li>
              <strong>Copy the URL:</strong> Copy the full URL from your browser's address bar
            </li>
            <li>
              <strong>Add to collection:</strong> Paste the URL in the "Add New Listing" section below
            </li>
            <li>
              <strong>Collaborate:</strong> Everyone on your team can add listings - they'll sync automatically!
            </li>
            <li>
              <strong>Generate PDF:</strong> When ready, click "Generate PDF" to create a beautiful document with all listings
            </li>
          </ol>
          
          <div className="tip">
            💡 <strong>Tip:</strong> The tool automatically fetches hero images (og:image) from each listing. 
            If images fail to load, check "Force Image Proxy" in the PDF settings!
          </div>
        </>
      )}
    </div>
  );
}

export default Instructions;

