import React, { useState } from 'react';
import axios from 'axios';
import { Lightbulb, Lock, HeartPulse, Banknote, GraduationCap, ChevronRight } from 'lucide-react';

const API_BASE = 'http://localhost:8000/api/v1/chat';

const Insights = () => {
  const [insights, setInsights] = useState({
    healthcare: null,
    financial: null,
    education: null
  });
  
  const [loading, setLoading] = useState({
    healthcare: false,
    financial: false,
    education: false
  });

  const generateInsight = async (category) => {
    setLoading(prev => ({ ...prev, [category]: true }));
    try {
      const res = await axios.post(`${API_BASE}/insights`, { category });
      setInsights(prev => ({ ...prev, [category]: res.data.insight }));
    } catch (err) {
      console.error("Error generating insight:", err);
      setInsights(prev => ({ ...prev, [category]: "Failed to generate insight. Please try again." }));
    } finally {
      setLoading(prev => ({ ...prev, [category]: false }));
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-8">
      
      {/* Header Section */}
      <div className="flex flex-col mb-4 relative z-10">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2.5 bg-amber-500/10 rounded-lg border border-amber-500/20 text-amber-400">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">AI Insights</h1>
            <p className="text-sm font-medium text-emerald-400 flex items-center mt-1">
              <Lock className="w-4 h-4 mr-1.5" />
              Insights generated from your private data stored locally.
            </p>
          </div>
        </div>
      </div>

      {/* Privacy Banner */}
      <div className="bg-gray-900/50 border border-gray-800/80 rounded-xl p-4 flex items-center justify-center space-x-3 shadow-inner">
        <Lock className="w-4 h-4 text-emerald-500" />
        <p className="text-xs font-medium text-gray-400 tracking-wide">
          All insights are generated locally using your encrypted data. Nothing is sent to external servers.
        </p>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Healthcare Insight Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)]">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-gray-800 rounded-md text-gray-400">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-200">Health Insights</h3>
          </div>
          
          <div className="flex-1 mb-6 min-h-[80px]">
            {loading.healthcare ? (
              <div className="space-y-2">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-4/6"></div>
              </div>
            ) : insights.healthcare ? (
              <p className="text-sm text-gray-300 leading-relaxed font-normal">
                {insights.healthcare}
              </p>
            ) : (
              <p className="text-sm text-gray-500 italic">
                Generate an insight to analyze your healthcare Vault data.
              </p>
            )}
          </div>
          
          <button 
            onClick={() => generateInsight('healthcare')}
            disabled={loading.healthcare}
            className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading.healthcare ? 'Analyzing...' : 'Generate Insight'}
            {!loading.healthcare && <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />}
          </button>
        </div>

        {/* Financial Insight Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)]">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-gray-800 rounded-md text-gray-400">
              <Banknote className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-200">Financial Insights</h3>
          </div>
          
          <div className="flex-1 mb-6 min-h-[80px]">
            {loading.financial ? (
              <div className="space-y-2">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-4/6"></div>
              </div>
            ) : insights.financial ? (
              <p className="text-sm text-gray-300 leading-relaxed font-normal">
                {insights.financial}
              </p>
            ) : (
              <p className="text-sm text-gray-500 italic">
                Generate an insight to analyze your financial Vault data.
              </p>
            )}
          </div>
          
          <button 
            onClick={() => generateInsight('financial')}
            disabled={loading.financial}
            className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading.financial ? 'Analyzing...' : 'Generate Insight'}
            {!loading.financial && <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />}
          </button>
        </div>

        {/* Education Insight Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)]">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-gray-800 rounded-md text-gray-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-200">Education Insights</h3>
          </div>
          
          <div className="flex-1 mb-6 min-h-[80px]">
            {loading.education ? (
              <div className="space-y-2">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-4/6"></div>
              </div>
            ) : insights.education ? (
              <p className="text-sm text-gray-300 leading-relaxed font-normal">
                {insights.education}
              </p>
            ) : (
              <p className="text-sm text-gray-500 italic">
                Generate an insight to analyze your education Vault data.
              </p>
            )}
          </div>
          
          <button 
            onClick={() => generateInsight('education')}
            disabled={loading.education}
            className="w-full py-2.5 bg-gray-950 hover:bg-gray-800 text-gray-300 border border-gray-800 hover:border-gray-700 rounded-md text-sm font-medium transition-colors flex justify-center items-center group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading.education ? 'Analyzing...' : 'Generate Insight'}
            {!loading.education && <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Insights;
