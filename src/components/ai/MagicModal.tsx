import React, { useState, useRef, useEffect } from 'react';
import { X, UploadCloud, FileText, Camera, Wand2, Loader2, FileCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { analyzeDataWithGemini, analyzeFileWithGemini } from '../../lib/geminiClient';

interface Props {
  onClose: () => void;
}

const MagicModal: React.FC<Props> = ({ onClose }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isBackendAvailable, setIsBackendAvailable] = useState<boolean | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Check if backend is available
  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const checkBackend = async () => {
      try {
        const response = await fetch('http://localhost:5000/health', {
          method: 'GET',
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        setIsBackendAvailable(response.ok);
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          console.warn('Backend check timed out');
        }
        setIsBackendAvailable(false);
      }
    };

    checkBackend();
    return () => clearTimeout(timeoutId);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleProcess = async () => {
    setIsProcessing(true);
    setError(null);
    try {
      let result;
      
      if (uploadedFile) {
        // Use the file upload endpoint
        result = await analyzeFileWithGemini(uploadedFile);
      } else if (textInput.trim()) {
        // Use the text processing endpoint
        result = await analyzeDataWithGemini(textInput);
      } else {
        setError('Please provide text or upload a file');
        setIsProcessing(false);
        return;
      }
      
      // Validate result
      if (!result || !result.columns || !result.rows) {
        throw new Error('Invalid response from analysis service');
      }
      
      // Navigate to a new workspace with processed data
      const workspaceId = 'ai-' + Math.random().toString(36).substr(2, 6);
      navigate(`/workspace/${workspaceId}`, { state: { processedData: result } });
      onClose();
    } catch (err: any) {
      console.error('Processing error:', err);
      setError(err?.message || 'An error occurred during processing. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-[600px] overflow-hidden transform transition-all animate-scale-up border border-gray-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-primary-50 to-white">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-primary-100 rounded-lg shadow-sm">
              <Wand2 className="w-5 h-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-purple-600">
              Magic Upload
            </h2>
          </div>
          <button 
            onClick={onClose}
            title="Close modal"
            className="p-1.5 text-gray-400 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col space-y-6 overflow-y-auto">
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="relative">
                 <div className="absolute inset-0 border-4 border-primary-200 rounded-full animate-ping opacity-20"></div>
                 <Loader2 className="w-16 h-16 text-primary-500 animate-spin relative z-10" />
              </div>
              <h3 className="text-lg font-medium text-gray-800">AI is analyzing your data...</h3>
              <p className="text-sm text-gray-500 text-center max-w-sm">
                Extracting text, predicting columns, and generating relevant spreadsheet tabs.
              </p>
            </div>
          ) : (
            <>
              {/* Drag & Drop Zone */}
              <div 
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all duration-300 relative overflow-hidden group 
                  ${isHovering ? 'border-primary-500 bg-primary-50/50 scale-[1.02]' 
                  : uploadedFile ? 'border-green-400 bg-green-50/30' : 'border-gray-300 hover:border-primary-400 bg-gray-50/50'}`}
                onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
                onDragLeave={() => setIsHovering(false)}
                onDrop={handleDrop}
                onClick={() => !uploadedFile && fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  title="Upload file"
                  className="hidden" 
                  onChange={handleFileChange}
                  accept=".pdf,.docx,image/*"
                  aria-label="File upload input"
                />
                
                {uploadedFile ? (
                  <div className="flex flex-col items-center space-y-3 z-10">
                    <div className="p-3 bg-green-100 rounded-full text-green-600 shadow-sm animate-bounce-slight">
                      <FileCheck className="w-8 h-8" />
                    </div>
                    <p className="text-gray-800 font-medium font-medium">{uploadedFile.name}</p>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                      className="text-xs text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove file
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center space-y-3 z-10 cursor-pointer">
                    <div className="flex space-x-2 text-primary-500 mb-2">
                      <FileText className="w-6 h-6 transform group-hover:-translate-x-2 group-hover:rotate-[-10deg] transition-transform" />
                      <UploadCloud className="w-8 h-8 group-hover:-translate-y-2 transition-transform" />
                      <Camera className="w-6 h-6 transform group-hover:translate-x-2 group-hover:rotate-[10deg] transition-transform" />
                    </div>
                    <h3 className="text-gray-800 outline-none font-semibold text-lg">
                      Drop a file or <span className="text-primary-600 underline decoration-primary-300 underline-offset-4">browse</span>
                    </h3>
                    <p className="text-sm text-gray-500 text-center px-4">
                      Supports PDFs, Word docs, CSVs, and Images (Handwriting/OCR)
                    </p>
                  </div>
                )}
                
                {/* Decorative blob */}
                <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-primary-100 rounded-full mix-blend-multiply opacity-50 blur-2xl group-hover:bg-primary-200 transition-all duration-700" />
              </div>

              <div className="flex items-center text-gray-400 my-2">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="px-4 text-xs font-medium uppercase tracking-wider">OR PASTE TEXT</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {isBackendAvailable === false && (
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg text-amber-700 text-sm font-medium flex items-center space-x-2">
                  <span>⚠️ AI Backend is offline. Using mock extraction mode.</span>
                </div>
              )}

              {/* Text Area */}
              <div>
                <textarea 
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Paste unstructured data here... (e.g. 'John spent $40 on food and $20 on gas today')"
                  className="w-full h-28 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none font-medium text-gray-700"
                />
              </div>
              
              {error && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm font-medium">
                  {error}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!isProcessing && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end space-x-3">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleProcess}
              disabled={!uploadedFile && !textInput.trim()}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm ${
                uploadedFile || textInput.trim() 
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-md hover:from-primary-600 hover:to-primary-700 transform hover:-translate-y-0.5' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Wand2 className="w-4 h-4" />
              <span>Auto-Magically Analyze</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MagicModal;
