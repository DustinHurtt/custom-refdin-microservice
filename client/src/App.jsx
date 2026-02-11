import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Instructions from './components/Instructions';
import URLInput from './components/URLInput';
import ProgressBar from './components/ProgressBar';
import StatusCards from './components/StatusCards';
import LogViewer from './components/LogViewer';
import Footer from './components/Footer';
import UserNameModal from './components/UserNameModal';
import { getListings } from './services/api';
import './styles/miami-theme.css';

function App() {
  const [userName, setUserName] = useState('');
  const [showNameModal, setShowNameModal] = useState(true);
  const [listings, setListings] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, success: 0, failed: 0 });
  const [statusCards, setStatusCards] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Check if user name is stored
    const stored = localStorage.getItem('userName');
    if (stored) {
      setUserName(stored);
      setShowNameModal(false);
    }

    // Load existing listings from backend
    loadListings();
  }, []);

  const loadListings = async () => {
    try {
      const data = await getListings();
      setListings(data);
      addLog(`Loaded ${data.length} existing listings from database`, 'success');
    } catch (error) {
      addLog(`Failed to load listings: ${error.message}`, 'error');
    }
  };

  const handleNameSubmit = (name) => {
    setUserName(name);
    localStorage.setItem('userName', name);
    setShowNameModal(false);
    addLog(`Welcome, ${name}! 🌴`, 'success');
  };

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, message, type }]);
  };

  const updateStatusCard = (index, updates) => {
    setStatusCards(prev => {
      const newCards = [...prev];
      newCards[index] = { ...newCards[index], ...updates };
      return newCards;
    });
  };

  const updateProgress = (current, total, success, failed) => {
    setProgress({ current, total, success, failed });
  };

  return (
    <div className="app">
      {showNameModal && (
        <UserNameModal onSubmit={handleNameSubmit} />
      )}
      
      <div className="container">
        <Header userName={userName} />
        
        <Instructions />
        
        <URLInput
          userName={userName}
          onGenerateStart={() => setIsGenerating(true)}
          onGenerateEnd={() => setIsGenerating(false)}
          onProgress={updateProgress}
          onStatusUpdate={updateStatusCard}
          onLog={addLog}
          listings={listings}
          onListingsUpdate={setListings}
          setStatusCards={setStatusCards}
        />
        
        {isGenerating && (
          <ProgressBar progress={progress} />
        )}
        
        {statusCards.length > 0 && (
          <StatusCards cards={statusCards} />
        )}
        
        <LogViewer logs={logs} onClear={() => setLogs([])} />
        
        <Footer />
      </div>
    </div>
  );
}

export default App;

