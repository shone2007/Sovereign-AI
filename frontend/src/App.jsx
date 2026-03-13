import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import UploadData from './components/UploadData';
import Insights from './components/Insights';
import Login from './components/Login';
import Settings from './components/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Initialize default password if null
    if (!localStorage.getItem('appPassword')) {
      localStorage.setItem('appPassword', 'qwerty');
    }
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'chat':
        return <Chat />;
      case 'upload':
        return <UploadData />;
      case 'insights':
        return <Insights />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) {
    return <Login setIsAuthenticated={setIsAuthenticated} />;
  }

  return (
    <div className="flex h-screen bg-gray-950 text-gray-200 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-hidden flex flex-col ml-64">
        {/* Topbar / Header area */}
        <header className="h-16 border-b border-gray-800 bg-gray-950 flex items-center px-8 z-10 sticky top-0 shadow-sm">
          {activeTab !== 'dashboard' && (
            <h1 className="text-xl font-semibold capitalize tracking-wide text-gray-100">
              {activeTab}
            </h1>
          )}
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex items-center px-4 py-1.5 rounded-md bg-gray-900 border border-gray-800 text-gray-300 text-sm font-medium">
              <span className="w-2 h-2 rounded-sm bg-indigo-500 mr-2"></span>
              Local Execution Active
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative scroll-smooth">
          <div className="relative z-10 h-full max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
