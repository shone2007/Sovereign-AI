import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User, Loader2, History, Clock, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API_BASE = 'http://localhost:8000/api/v1/chat';

const Chat = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your local Sovereign AI. My memory is encrypted and I process everything on your computer. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('sovereign_ai_history');
      if (stored) {
        setSearchHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load history", e);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const executeSearch = async (text) => {
    if (!text.trim() || isLoading) return;

    setInput('');
    setIsHistoryOpen(false); // Close dropdown if it was used

    // Update history
    const historyItem = { text: text, timestamp: Date.now() };
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item.text !== text);
      const updated = [historyItem, ...filtered].slice(0, 10);
      localStorage.setItem('sovereign_ai_history', JSON.stringify(updated));
      return updated;
    });

    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setIsLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/message`, { message: text });
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.response, sources: res.data.sources }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Error: Could not reach the local AI engine. Make sure the backend and Ollama are running.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    executeSearch(input);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto bg-[#0b0f19] border border-gray-800 rounded-lg overflow-hidden relative">
      
      {/* Search History Dropdown */}
      <button 
        onClick={() => setIsHistoryOpen(!isHistoryOpen)} 
        className="absolute top-4 right-4 z-40 p-2 bg-gray-900 border border-gray-800 text-gray-400 hover:text-white rounded-md transition-colors hover:bg-gray-800 shadow-md"
        title="Search History"
      >
        <History className="w-5 h-5" />
      </button>

      {isHistoryOpen && (
        <div className="absolute top-16 right-4 z-50 w-80 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-800 flex justify-between items-center bg-gray-950/50">
            <h3 className="text-sm font-semibold text-gray-200 flex items-center">
              <History className="w-4 h-4 mr-2 text-indigo-400"/> Search History
            </h3>
            <button 
              onClick={() => {
                setSearchHistory([]);
                localStorage.removeItem('sovereign_ai_history');
              }} 
              className="text-gray-500 hover:text-rose-400 transition-colors p-1" 
              title="Clear History"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {searchHistory.length === 0 ? (
              <p className="text-xs text-gray-500 p-4 text-center italic">No recent searches.</p>
            ) : (
              <ul>
                {searchHistory.map((item, idx) => (
                  <li key={idx} className="border-b border-gray-800/50 last:border-0 hover:bg-gray-800/50 transition-colors">
                    <button 
                      onClick={() => executeSearch(item.text)}
                      className="w-full text-left px-4 py-3 focus:outline-none flex flex-col group"
                    >
                      <span className="text-sm text-gray-300 group-hover:text-indigo-300 transition-colors line-clamp-1 break-all">
                        {item.text}
                      </span>
                      <span className="text-[10px] text-gray-500 mt-1 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' }).format(new Date(item.timestamp))}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="flex-1 p-6 overflow-y-auto space-y-6 scroll-smooth pt-16">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex tracking-wide ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 border ${
                msg.role === 'user' 
                  ? 'bg-gray-800 border-gray-700 ml-4' 
                  : 'bg-gray-900 border-gray-800 text-emerald-400 mr-4'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-indigo-100" /> : <Bot className="w-5 h-5" />}
              </div>

              <div className={`p-4 rounded-lg text-sm leading-relaxed relative group ${
                msg.role === 'user'
                  ? 'bg-gray-800 text-gray-200 rounded-tr-sm border border-gray-700'
                  : 'bg-gray-900 border border-gray-800 text-gray-200 rounded-tl-sm'
              }`}>
                {msg.role === 'assistant' ? (
                  <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-gray-950 prose-pre:border prose-pre:border-gray-800 max-w-none">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  msg.content
                )}
              </div>

            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="flex flex-row">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-900 text-emerald-400 flex items-center justify-center mt-1 mr-4 border border-gray-800">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-xl bg-gray-900 border border-gray-800 rounded-tl-sm flex items-center space-x-2">
                <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                <span className="text-sm text-gray-400">Processing locally...</span>
              </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-gray-950/80 backdrop-blur border-t border-gray-800/60">
        <form onSubmit={sendMessage} className="flex relative items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your private AI..."
            className="w-full bg-gray-900 border border-gray-800 text-gray-200 rounded-md pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-gray-600 transition-all placeholder-gray-600"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-3 p-1.5 rounded-md bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:text-gray-600 text-gray-300 border border-gray-700 transition-all duration-200"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
