import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, HardDrive, MessageSquare, GraduationCap, FileText, ChevronRight, Lock, HeartPulse, Wallet, Brain, Timer, Settings, Loader2 } from 'lucide-react';

const API_BASE = 'http://localhost:8000/api/v1/data';

const Dashboard = ({ setActiveTab }) => {
  const [fileCounts, setFileCounts] = useState({
    healthcare: 0,
    education: 0,
    personal: 0,
    financial: 0
  });

  const [isLoading, setIsLoading] = useState(true);
  
  const [processingStats, setProcessingStats] = useState({
    documents_indexed: 0,
    embeddings_generated: 0,
    last_access_time: 'Loading...'
  });
  const [isReprocessing, setIsReprocessing] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${API_BASE}/files?t=${Date.now()}`);
        if (res.data && res.data.files) {
          setFileCounts({
            healthcare: res.data.files.healthcare?.length || 0,
            education: res.data.files.education?.length || 0,
            personal: res.data.files.personal?.length || 0,
            financial: res.data.files.financial?.length || 0
          });
        }
      } catch (err) {
        console.error("Error fetching file stats:", err);
      } finally {
        // slight delay to demo skeleton loaders smoothly
        setTimeout(() => setIsLoading(false), 800);
      }
    };
    const fetchProcessingStats = async () => {
      try {
        const res = await axios.get(`${API_BASE}/processing-status`);
        if (res.data) setProcessingStats(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
    fetchProcessingStats();
  }, []);

  const handleReprocess = async () => {
    setIsReprocessing(true);
    try {
      await axios.post(`${API_BASE}/reprocess`);
      // Re-fetch stats after reprocessing 
      const res = await axios.get(`${API_BASE}/processing-status`);
      if (res.data) setProcessingStats(res.data);
    } catch (err) {
      console.error("Error reprocessing:", err);
    } finally {
      setIsReprocessing(false);
    }
  };



  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-800/60">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2 flex items-center">
            Sovereign<span className="text-indigo-500 ml-1">AI</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Your private AI assistant that runs locally on your device.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-lg text-emerald-400">
          <Shield className="w-5 h-5" />
          <div className="flex flex-col ml-2">
            <span className="text-sm font-semibold leading-tight">Local Mode Active</span>
            <span className="text-xs text-emerald-500/80 leading-tight">All processing happens on your device.</span>
          </div>
        </div>
      </div>

      {/* Section 1: Data Vault */}
      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center mb-1">
            <HardDrive className="w-6 h-6 mr-3 text-indigo-400" />
            Your Data Vault
          </h2>
          <p className="text-gray-400 text-sm">Securely upload and store your private files. All files are encrypted locally and never leave your device.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Healthcare Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gray-800 rounded-md">
                <HeartPulse className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-200">Healthcare Data</h3>
            </div>
            {isLoading ? (
              <div className="h-4 bg-gray-800 rounded animate-pulse w-24 mb-6 flex-1"></div>
            ) : (
              <p className="text-gray-400 text-sm mb-6 flex-1">{fileCounts.healthcare} files secured</p>
            )}
            <button onClick={() => setActiveTab('upload')} className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group">
              Upload Data
              <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* Education Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gray-800 rounded-md">
                <GraduationCap className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-200">Education Data</h3>
            </div>
            {isLoading ? (
              <div className="h-4 bg-gray-800 rounded animate-pulse w-24 mb-6 flex-1"></div>
            ) : (
              <p className="text-gray-400 text-sm mb-6 flex-1">{fileCounts.education} files secured</p>
            )}
            <button onClick={() => setActiveTab('upload')} className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group">
              Upload Data
              <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* Personal Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gray-800 rounded-md">
                <FileText className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-200">Personal Data</h3>
            </div>
            {isLoading ? (
              <div className="h-4 bg-gray-800 rounded animate-pulse w-24 mb-6 flex-1"></div>
            ) : (
              <p className="text-gray-400 text-sm mb-6 flex-1">{fileCounts.personal} files secured</p>
            )}
            <button onClick={() => setActiveTab('upload')} className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group">
              Upload Data
              <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* Financial Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gray-800 rounded-md">
                <Wallet className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-200">Financial Data</h3>
            </div>
            {isLoading ? (
              <div className="h-4 bg-gray-800 rounded animate-pulse w-24 mb-6 flex-1"></div>
            ) : (
              <p className="text-gray-400 text-sm mb-6 flex-1">{fileCounts.financial} files secured</p>
            )}
            <button onClick={() => setActiveTab('upload')} className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group">
              Upload Data
              <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 3: AI Processing Status */}
      <section>
        <div className="mb-6 mb-1">
          <h2 className="text-2xl font-bold text-white flex items-center mb-1">
            <Settings className="w-6 h-6 mr-3 text-emerald-400" />
            AI Processing Status
          </h2>
          <p className="text-gray-400 text-sm">Monitor how the local AI processes the uploaded documents.</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gray-800/80 rounded-lg">
                <FileText className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Documents Indexed</p>
                <p className="text-lg font-bold text-gray-200">{processingStats.documents_indexed}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gray-800/80 rounded-lg">
                <Brain className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Embeddings Generated</p>
                <p className="text-lg font-bold text-gray-200">{processingStats.embeddings_generated}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gray-800/80 rounded-lg">
                <Timer className="w-6 h-6 text-amber-500/80" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">Last Access</p>
                <p className="text-lg font-bold text-gray-200 text-sm mt-0.5">{processingStats.last_access_time}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gray-800/80 rounded-lg">
                <Settings className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium mb-1">AI Engine Status</p>
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
                  <p className="text-sm font-bold text-emerald-400">Local Model Active</p>
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col items-center border-t border-gray-800 pt-6">
            <button
              onClick={handleReprocess}
              disabled={isReprocessing}
              className="px-6 py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
            >
              {isReprocessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin text-emerald-400" />
                  Processing Locally...
                </>
              ) : (
                'Reprocess Documents'
              )}
            </button>
            <p className="text-xs text-gray-500 mt-4 flex items-center">
               <Lock className="w-3 h-3 mr-1.5" />
               All AI processing runs locally on your device. No data is sent to external servers.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Banner */}
      <div className="bg-gray-900/50 border border-gray-800/80 rounded-xl p-4 flex items-center justify-center space-x-3 shadow-inner">
        <Lock className="w-4 h-4 text-gray-500" />
        <p className="text-xs font-medium text-gray-400 tracking-wide">
          Sovereign AI is designed for complete privacy. Your data is encrypted and processed locally on your device.
        </p>
      </div>

    </div>
  );
};

export default Dashboard;
