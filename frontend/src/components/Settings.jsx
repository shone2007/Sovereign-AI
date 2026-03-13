import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, ShieldCheck, Lock, FileText, ChevronDown } from 'lucide-react';

const Settings = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isTermsExpanded, setIsTermsExpanded] = useState(false);

  const [isPasswordExpanded, setIsPasswordExpanded] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('sovereign_ai_terms_accepted');
    if (accepted === 'true') {
      setTermsAccepted(true);
    }
  }, []);

  const handleVerifyPassword = (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    const storedPassword = localStorage.getItem('appPassword');
    
    if (currentPassword !== storedPassword) {
      setMessage({ type: 'error', text: 'Incorrect password. Please try again.' });
      return;
    }
    
    setIsVerified(true);
    setMessage({ type: '', text: '' });
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (newPassword.length !== 6) {
      setMessage({ type: 'error', text: 'New password must be exactly 6 characters long.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    localStorage.setItem('appPassword', newPassword);
    setMessage({ type: 'success', text: 'Password updated successfully.' });
    
    setNewPassword('');
    setConfirmPassword('');
    setCurrentPassword('');
    setIsVerified(false);
    setIsPasswordExpanded(false);

    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto space-y-6">
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm p-8">
        
        {message.text && message.type === 'success' && (
          <div className="px-4 py-3 mb-6 rounded-lg flex items-center shadow-md transition-all bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <span className="font-semibold text-sm tracking-wide">{message.text}</span>
          </div>
        )}

        <div 
          onClick={() => setIsPasswordExpanded(!isPasswordExpanded)}
          className="flex items-center justify-between cursor-pointer group pb-2 border-b border-gray-800/50 transition-colors hover:border-gray-700/50"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50 group-hover:bg-gray-800 transition-colors">
              <Lock className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-100 tracking-wide transition-colors group-hover:text-white">Change Password</h2>
              <p className="text-sm text-gray-400 mt-1">Update the password used to unlock Sovereign AI.</p>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isPasswordExpanded ? 'max-h-[600px] opacity-100 pt-8' : 'max-h-0 opacity-0'}`}>
          {!isVerified ? (
            <form onSubmit={handleVerifyPassword} className="space-y-6 max-w-md">
              {message.text && message.type === 'error' && (
                <div className="px-4 py-3 rounded-lg flex items-center shadow-md transition-all bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <span className="font-semibold text-sm tracking-wide">{message.text}</span>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Enter current password to continue</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 text-gray-200 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder-gray-600"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg px-6 py-2.5 text-sm transition-all shadow-md flex items-center border border-gray-700 hover:border-gray-600"
                disabled={!currentPassword}
              >
                Verify Password
              </button>
            </form>
          ) : (
            <form onSubmit={handleUpdatePassword} className="space-y-6 max-w-md">
              {message.text && message.type === 'error' && (
                <div className="px-4 py-3 rounded-lg flex items-center shadow-md transition-all bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <span className="font-semibold text-sm tracking-wide">{message.text}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">New Password (6 characters)</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    maxLength={6}
                    className="w-full bg-gray-950 border border-gray-800 text-gray-200 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    maxLength={6}
                    className="w-full bg-gray-950 border border-gray-800 text-gray-200 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors placeholder-gray-600"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg px-6 py-2.5 text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center"
                disabled={!newPassword || !confirmPassword}
              >
                <ShieldCheck className="w-4 h-4 mr-2" />
                Update Password
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 pt-6">
          <p className="text-xs text-gray-500 leading-relaxed max-w-2xl italic">
            "For security reasons, password verification is required before making changes."
          </p>
        </div>
      </div>

      {/* Terms & Conditions Section */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-sm p-8 mt-6">
        
        <div 
          onClick={() => setIsTermsExpanded(!isTermsExpanded)}
          className="flex items-center justify-between cursor-pointer group pb-2 border-b border-gray-800/50 transition-colors hover:border-gray-700/50"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/50 group-hover:bg-gray-800 transition-colors">
              <FileText className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-100 tracking-wide transition-colors group-hover:text-white">Terms & Conditions</h2>
              <p className="text-sm text-gray-400 mt-1">View the terms governing the use of Sovereign AI.</p>
            </div>
          </div>
          <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${isTermsExpanded ? 'rotate-180' : ''}`} />
        </div>
        
        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isTermsExpanded ? 'max-h-[800px] opacity-100 pt-8' : 'max-h-0 opacity-0'}`}>
          <div className="max-h-64 overflow-y-auto pr-4 space-y-4 mb-6 scroll-smooth scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
            <p className="text-sm text-gray-300 leading-relaxed">
              Welcome to Sovereign AI.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              Sovereign AI is a privacy-first personal AI system designed to run locally on your device. By using this application, you agree to the following terms:
            </p>

            <ol className="list-decimal list-outside ml-4 space-y-4 text-sm text-gray-400 marker:text-indigo-400 marker:font-semibold">
              <li className="pl-2">
                <span className="font-semibold text-gray-300">Local Processing</span><br />
                All AI processing occurs locally on your device and no personal data is sent to external servers.
              </li>
              <li className="pl-2">
                <span className="font-semibold text-gray-300">Data Ownership</span><br />
                Users retain full ownership of all files uploaded into the system.
              </li>
              <li className="pl-2">
                <span className="font-semibold text-gray-300">Data Responsibility</span><br />
                Users are responsible for managing and securing the data stored on their device.
              </li>
              <li className="pl-2">
                <span className="font-semibold text-gray-300">Encryption</span><br />
                Sensitive files may be stored using encryption to protect personal information.
              </li>
              <li className="pl-2">
                <span className="font-semibold text-gray-300">Experimental Software</span><br />
                This application is a prototype and may change in future versions.
              </li>
              <li className="pl-2">
                <span className="font-semibold text-gray-300">Responsible Use</span><br />
                Users should not upload illegal or harmful content into the system.
              </li>
            </ol>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800/50">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  const isChecked = e.target.checked;
                  setTermsAccepted(isChecked);
                  localStorage.setItem('sovereign_ai_terms_accepted', isChecked.toString());
                }}
                className="w-5 h-5 rounded border-gray-700 bg-gray-950 text-indigo-500 focus:ring-indigo-500/50 focus:ring-offset-gray-900 transition-colors cursor-pointer"
              />
              <span className="text-sm font-medium text-gray-300 group-hover:text-gray-100 transition-colors tracking-wide">
                I agree to the Terms & Conditions.
              </span>
            </label>
            <p className="text-xs text-indigo-400/80 mt-3 ml-8 leading-relaxed italic">
              "Sovereign AI is designed to protect user privacy by keeping data processing on-device."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
