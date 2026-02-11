import React from 'react';

function ProgressBar({ progress }) {
  const { current, total, success, failed } = progress;
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;
  const avgTime = 5; // Rough estimate
  const remaining = (total - current) * avgTime;

  return (
    <div className="progress-container active">
      <div className="progress-bar-wrapper">
        <div 
          className="progress-bar" 
          style={{ width: `${percentage}%` }}
        >
          {percentage}%
        </div>
      </div>
      <div className="progress-info">
        <span className="progress-text">
          Processing {current} of {total} listings • ✓ {success} • ✗ {failed}
        </span>
        <span className="eta-text">
          {current < total && remaining > 0 
            ? `ETA: ~${Math.ceil(remaining)}s` 
            : 'Complete!'}
        </span>
      </div>
    </div>
  );
}

export default ProgressBar;

