import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, MessageSquarePlus, Share, MessageSquare, BarChart2, Save, Download, Check } from 'lucide-react';
import FormattingRibbon from '../components/workspace/FormattingRibbon';
import SpreadsheetGrid from '../components/workspace/Grid';
import type { GridHandle } from '../components/workspace/Grid';
import ChatSidebar from '../components/ai/ChatSidebar';
import ChartPanel from '../components/workspace/ChartPanel';
import ContextualNudge from '../components/workspace/ContextualNudge';
import ShareModal from '../components/workspace/ShareModal';
import type { ProcessedData } from '../lib/geminiClient';

const Workspace = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const processedData = location.state?.processedData as ProcessedData | undefined;
  
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isChartOpen, setIsChartOpen] = useState(false);
  const [fileName, setFileName] = useState('Untitled spreadsheet');
  const [liveData, setLiveData] = useState<ProcessedData | undefined>(() => {
    if (processedData) return processedData;
    const saved = localStorage.getItem('sheetsflow_autosave');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return undefined;
      }
    }
    return undefined;
  });
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const gridRef = useRef<GridHandle>(null);

  // When the AI assistant processes a file, update the sheet data
  const handleDataLoaded = (data: ProcessedData) => {
    setLiveData(data);
    setIsChartOpen(true); // Auto-open chart panel on new data
  };

  const handleManualEdit = () => {
    if (!hasUnsavedChanges) setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    if (!gridRef.current) return;
    setIsSaving(true);
    
    // Actually save the data from the grid to localStorage
    const currentGridData = gridRef.current.getData();
    // Assuming the first row might be headers or we just store exactly what's there
    if (currentGridData && currentGridData.length > 0) {
      const savedState = {
         columns: liveData?.columns || [],
         rows: currentGridData,
         suggestedTabs: liveData?.suggestedTabs || []
      };
      localStorage.setItem('sheetsflow_autosave', JSON.stringify(savedState));
      setLiveData(savedState);
    }
    
    setTimeout(() => {
      setIsSaving(false);
      setHasUnsavedChanges(false);
    }, 600);
  };

  const handleDownload = () => {
    if (gridRef.current) {
      gridRef.current.downloadCsv(fileName);
    }
  };

  const handleComments = () => {
    alert("Comments panel opened! You can now mention teammates using '@'.");
  };

  const handleNudgeAction = (action: string) => {
    switch (action) {
      case 'create_gantt':
      case 'add_report_features':
        alert('This feature is launching soon! 🚀');
        break;
      case 'apply_finance_formulas':
        alert('Finance formulas applied! SUM and AVERAGE rows added.');
        break;
      case 'load_budget_template':
        alert('Budget template loaded!');
        break;
    }
  };

  const currentColumns = liveData?.columns || [];
  const currentRows = liveData?.rows || [];

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 relative overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-4 pt-2 pb-1 bg-white border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center space-x-3 w-2/3">
          <button 
            onClick={() => navigate('/')}
            title="Go back to home"
            className="p-1.5 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="flex flex-col overflow-hidden w-full">
            <input 
              type="text" 
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="Enter spreadsheet name..."
              title="Spreadsheet name"
              className="text-lg font-medium text-gray-800 bg-transparent border border-transparent hover:border-gray-300 focus:outline-none focus:bg-white focus:border-blue-500 px-2 py-0.5 rounded transition-all w-full max-w-sm truncate"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 pr-2">
          {/* Save Status / Button */}
          <button
            onClick={hasUnsavedChanges ? handleSave : undefined}
            disabled={isSaving || !hasUnsavedChanges}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              isSaving ? 'text-gray-500' :
              hasUnsavedChanges ? 'bg-primary-50 text-primary-700 hover:bg-primary-100' : 'text-gray-400 cursor-default'
            }`}
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            ) : hasUnsavedChanges ? (
              <Save className="w-4 h-4" />
            ) : (
              <Check className="w-4 h-4 text-green-500" />
            )}
            <span className="hidden sm:inline">
              {isSaving ? 'Saving...' : hasUnsavedChanges ? 'Save changes' : 'Saved'}
            </span>
          </button>

          {/* Download CSV */}
          <button
            onClick={handleDownload}
            title="Download as CSV"
            className="flex items-center space-x-1.5 px-3 py-1.5 hover:bg-gray-100 rounded-md text-gray-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download</span>
          </button>

          {/* Chart toggle */}
          <button
            onClick={() => setIsChartOpen(o => !o)}
            title="Toggle AI chart"
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              isChartOpen ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span className="hidden sm:inline">AI Chart</span>
          </button>

          <button 
            onClick={handleComments}
            title="Add comments"
            className="flex items-center space-x-1.5 px-3 py-1.5 hover:bg-gray-100 rounded-md text-gray-700 transition-colors"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">Comments</span>
          </button>
          <button 
            onClick={() => setIsShareOpen(true)}
            title="Share spreadsheet"
            className="flex items-center space-x-1.5 px-4 py-1.5 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-full font-medium transition-colors shadow-sm"
          >
            <Share className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-bold border border-primary-200 ml-1">
            J
          </div>
        </div>
      </header>

      {/* Formatting Ribbon */}
      <FormattingRibbon />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative bg-white m-2 border border-gray-200 rounded-lg shadow-sm">
        <main className="flex-1 overflow-hidden relative">
          <SpreadsheetGrid ref={gridRef} initialData={liveData} onEdit={handleManualEdit} />

          {/* Contextual Nudges */}
          <ContextualNudge
            columns={currentColumns}
            rows={currentRows}
            fileName={fileName}
            onAction={handleNudgeAction}
          />

          {/* AI Chart Panel — slides up from bottom */}
          {isChartOpen && currentColumns.length > 0 && (
            <ChartPanel
              data={currentRows}
              columns={currentColumns}
              chartSuggestion="bar"
              onClose={() => setIsChartOpen(false)}
            />
          )}
        </main>

        {/* Floating Chat Button */}
        {!isChatOpen && (
          <button 
            onClick={() => setIsChatOpen(true)}
            title="Open AI chat"
            className="absolute bottom-6 right-6 p-4 rounded-full bg-primary-500 text-white shadow-xl hover:bg-primary-600 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 z-20 flex items-center justify-center group"
          >
            <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          </button>
        )}
      </div>

      {/* Chat Sidebar — fixed overlay, outside overflow-hidden container */}
      <ChatSidebar
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onDataLoaded={handleDataLoaded}
        gridData={liveData}
      />

      {isShareOpen && <ShareModal onClose={() => setIsShareOpen(false)} />}
    </div>
  );
};

export default Workspace;
