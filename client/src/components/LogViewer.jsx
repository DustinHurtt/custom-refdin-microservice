import React, { useEffect, useRef } from 'react';

function LogViewer({ logs, onClear }) {
  const logContainerRef = useRef(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  if (logs.length === 0) return null;

  return (
    <div className="log-container active">
      <div className="log-header">
        <span>📋 Activity Log</span>
        <button onClick={onClear} className="btn-clear-log">Clear</button>
      </div>
      <div className="log-content" ref={logContainerRef}>
        {logs.map((log, index) => (
          <div key={index} className={`log-entry log-${log.type}`}>
            [{log.timestamp}] {log.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogViewer;

