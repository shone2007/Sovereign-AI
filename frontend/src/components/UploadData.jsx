import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { HardDrive, Upload, CheckCircle2, Trash2, HeartPulse, GraduationCap, FileText, Wallet } from 'lucide-react';

const API_BASE = 'http://localhost:8000/api/v1/data';

const categories = [
  {
    id: 'healthcare',
    title: 'Healthcare Data',
    icon: <HeartPulse className="w-5 h-5" />,
    description: 'Upload medical reports, prescriptions, lab results, or health records.',
  },
  {
    id: 'education',
    title: 'Education Data',
    icon: <GraduationCap className="w-5 h-5" />,
    description: 'Upload transcripts, study notes, assignments, or certificates.',
  },
  {
    id: 'personal',
    title: 'Personal Documents',
    icon: <FileText className="w-5 h-5" />,
    description: 'Upload identity documents, resumes, certificates, or personal files.',
  },
  {
    id: 'financial',
    title: 'Financial Data',
    icon: <Wallet className="w-5 h-5" />,
    description: 'Upload bank statements, expense sheets, or financial records.',
  }
];

const UploadData = () => {
  const [filesByCategory, setFilesByCategory] = useState({
    healthcare: [],
    education: [],
    personal: [],
    financial: []
  });
  const [uploadingCategory, setUploadingCategory] = useState(null);
  const [uploadStateText, setUploadStateText] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${API_BASE}/files?t=${Date.now()}`);
      if (res.data && res.data.files) {
        setFilesByCategory(res.data.files);
      }
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  };

  const handleFileUpload = async (e, category) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingCategory(category);
    setUploadStateText('Uploading...');
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);

    try {
      // Small artificial delay to show 'Uploading...' before 'Encrypting...' for effect
      setTimeout(() => setUploadStateText('Encrypting...'), 500);

      const res = await axios.post(`http://127.0.0.1:8000/upload-file`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      if (res.data.status === 'success') {
        setSuccessMessage(res.data.message || 'File uploaded and secured.');
        setTimeout(() => setSuccessMessage(''), 4000);
        fetchFiles();
      } else {
        alert(res.data.message || 'Upload failed.');
      }
      
    } catch (error) {
      console.error(error);
      const errorMsg = error.response?.data?.detail || 'Upload failed. Please ensure the file is valid.';
      alert(errorMsg);
    } finally {
      setUploadingCategory(null);
      setUploadStateText('');
      e.target.value = null; // Reset input
    }
  };

  const handleDeleteFile = async (category, filename) => {
    
    // Optimistically remove from UI
    setFilesByCategory(prev => ({
      ...prev,
      [category]: prev[category].filter(f => f !== filename)
    }));

    try {
      const safeFilename = filename.replace('.enc', '');
      await axios.delete(`${API_BASE}/files/${category}/${encodeURIComponent(safeFilename)}`);
      setSuccessMessage('File deleted successfully');
      setTimeout(() => setSuccessMessage(''), 4000);
      fetchFiles();
    } catch (error) {
      console.error("Error deleting file:", error.response?.data || error.message);
      setErrorMessage(`Failed to delete file: ${error.response?.data?.detail || error.message}`);
      setTimeout(() => setErrorMessage(''), 8000);
      // Revert the optimistic update
      fetchFiles();
    }
  };

  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto space-y-8">
      
      {/* Header Section */}
      <div className="flex flex-col mb-4 relative z-10">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2.5 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Upload Data</h1>
            <p className="text-sm font-medium text-emerald-400 flex items-center mt-1">
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              Your files are encrypted locally and never leave your device.
            </p>
          </div>
        </div>
      </div>

      {successMessage && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-lg flex items-center shadow-lg transition-all">
          <CheckCircle2 className="w-5 h-5 mr-2" />
          <span className="font-semibold text-sm tracking-wide">{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-lg flex items-center shadow-lg transition-all">
          <span className="font-semibold text-sm tracking-wide">{errorMessage}</span>
        </div>
      )}

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col relative overflow-hidden group hover:border-gray-700 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-gray-800 rounded-md text-gray-400">{cat.icon}</div>
              <h2 className="text-base font-semibold tracking-wide text-gray-100">{cat.title}</h2>
            </div>
            
            <p className="text-sm text-gray-400 mb-6 leading-relaxed min-h-[40px]">
              {cat.description}
            </p>

            {/* Upload Zone */}
            <div className="relative mb-6">
              <input 
                type="file" 
                accept=".pdf,.xlsx,.csv,.txt"
                onChange={(e) => handleFileUpload(e, cat.id)}
                disabled={uploadingCategory !== null}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed" 
              />
              <div className={`flex items-center justify-center p-4 border-2 border-dashed rounded-md transition-all ease-[cubic-bezier(0.4,0,0.2,1)] duration-200 ${uploadingCategory === cat.id ? 'border-indigo-500/50 bg-indigo-500/10' : 'border-gray-700 hover:border-indigo-500/50 hover:bg-gray-800/50 bg-gray-950/50'}`}>
                <div className="flex flex-col items-center space-y-2 text-center">
                  {uploadingCategory === cat.id ? (
                    <div className="animate-spin w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full" />
                  ) : (
                    <Upload className="w-5 h-5 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                  )}
                  <span className={`text-xs font-semibold uppercase tracking-wider ${uploadingCategory === cat.id ? 'text-indigo-400' : 'text-gray-400'}`}>
                    {uploadingCategory === cat.id ? uploadStateText : 'Upload File (PDF, CSV, TXT)'}
                  </span>
                </div>
              </div>
            </div>

            {/* File List */}
            <div className="flex-1 mt-auto">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Uploaded Files</h3>
              {filesByCategory[cat.id]?.length === 0 ? (
                <p className="text-xs text-gray-600 italic">No files in this category yet.</p>
              ) : (
                <ul className="space-y-2">
                  {filesByCategory[cat.id]?.map((filename, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-300 bg-gray-900/50 border border-gray-800/80 px-3 py-2 rounded-md transition-colors hover:bg-gray-800/80">
                      <span className="truncate flex-1">{filename}</span>
                      <button 
                        onClick={() => handleDeleteFile(cat.id, filename)}
                        className="text-gray-500 hover:text-rose-400 transition-colors ml-2 p-1"
                        title="Delete file"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadData;
