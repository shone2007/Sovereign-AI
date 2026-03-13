import React from 'react';
import { ShieldAlert, Database, Lock, ArrowRight, Fingerprint, WifiOff } from 'lucide-react';

const Home = ({ setActiveTab }) => {
  return (
    <div className="flex flex-col w-full pb-24">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] text-center max-w-4xl mx-auto px-4 mb-24 mt-12">
        <div className="w-16 h-16 bg-gray-900 border border-gray-800 rounded-2xl flex items-center justify-center mb-8">
          <ShieldAlert className="w-8 h-8 text-indigo-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Sovereign Intelligence
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-10 font-normal">
          Local-first zero-knowledge architecture. Local encryption. Total digital sovereignty.
        </p>
        <button 
          onClick={() => setActiveTab('dashboard')}
          className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-base font-medium px-6 py-3 rounded-md transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5"
        >
          Enter Vault
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </section>

      {/* Feature Grid Section */}
      <section className="max-w-6xl mx-auto px-4 mb-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl flex flex-col transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-gray-800">
            <Lock className="w-5 h-5 text-gray-400 mb-6" />
            <h3 className="text-base text-gray-200 font-semibold mb-2">AES-256 Encryption</h3>
            <p className="text-gray-400 text-sm leading-relaxed md:min-h-[80px] font-normal">Every byte of personal data is symmetrically encrypted before touching your local disk.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl flex flex-col transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-gray-800">
            <Database className="w-5 h-5 text-gray-400 mb-6" />
            <h3 className="text-base text-gray-200 font-semibold mb-2">Local Vector DB</h3>
            <p className="text-gray-400 text-sm leading-relaxed md:min-h-[80px] font-normal">Semantic memory banks built on raw NumPy and sentence-transformers executing completely offline.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl flex flex-col transition-colors ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-gray-800">
            <WifiOff className="w-5 h-5 text-gray-400 mb-6" />
            <h3 className="text-base text-gray-200 font-semibold mb-2">Zero Cloud APIs</h3>
            <p className="text-gray-400 text-sm leading-relaxed md:min-h-[80px] font-normal">No telemetry. No cloud inference models. 100% private execution mapping to your local constraints.</p>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-[#0b0f19] border-y border-gray-800 py-24 w-full mb-32">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">The local-first Retrieval-Augmented Generation (RAG) pipeline.</p>
          </div>
          <div className="space-y-12 max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-indigo-900/50 border border-indigo-500/30 flex items-center justify-center text-xl font-bold text-indigo-400">1</div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-200 mb-2">Ingest & Encrypt</h3>
                <p className="text-gray-400 leading-relaxed">You input personal notes, financial records, or health data. The backend immediately symmetrically encrypts the raw strings using AES protocols before any storage takes place.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-emerald-900/50 border border-emerald-500/30 flex items-center justify-center text-xl font-bold text-emerald-400">2</div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-200 mb-2">Semantic Vectorization</h3>
                <p className="text-gray-400 leading-relaxed">Text is passed through a lightweight local language model executing natively on your CPU, converting concepts into high-dimensional numerical arrays.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-rose-900/50 border border-rose-500/30 flex items-center justify-center text-xl font-bold text-rose-400">3</div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-200 mb-2">Private Inference</h3>
                <p className="text-gray-400 leading-relaxed">When you query the AI Assistant, it semantically searches the array, decrypts highly-relevant context, and injects it into a local LLM—generating answers securely without internet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & CTA Section */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <Fingerprint className="w-12 h-12 text-gray-600 mx-auto mb-6" />
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Initialize Data Vault</h2>
        <p className="text-gray-400 mb-8 text-base leading-relaxed font-normal">Configure your encrypted namespace and connect local models.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="w-full sm:w-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md font-medium transition-colors ease-[cubic-bezier(0.4,0,0.2,1)]"
          >
            System Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className="w-full sm:w-auto px-6 py-2 bg-transparent border border-gray-700 hover:bg-gray-800 text-gray-300 rounded-md font-medium transition-colors ease-[cubic-bezier(0.4,0,0.2,1)]"
          >
            Execute Query
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;
