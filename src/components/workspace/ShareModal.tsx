import { useState } from 'react';
import { X, Link2, Users, Check } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const ShareModal: React.FC<Props> = ({ onClose }) => {
  const [permission, setPermission] = useState<'Editor' | 'Viewer'>('Editor');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-xl shadow-2xl w-[480px] overflow-hidden transform transition-all animate-scale-up border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center tracking-tight">
            <Users className="w-5 h-5 mr-2 text-primary-500" />
            Share "Untitled spreadsheet"
          </h2>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Add people and groups"
                className="w-full pl-4 pr-24 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-gray-700"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-primary-50 text-primary-600 hover:bg-primary-100 font-medium rounded-md text-sm transition-colors">
                Share
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900">General access</h3>
            
            <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white rounded-full border border-gray-200 shadow-sm">
                  <Link2 className="w-5 h-5 text-gray-600 hover:text-primary-600 transition-colors cursor-pointer" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Anyone with the link</p>
                  <p className="text-xs text-gray-500 mt-0.5">Anyone on the internet with the link can view</p>
                </div>
              </div>
              <div className="relative">
                <select 
                  className="appearance-none bg-white border border-gray-200 text-gray-700 text-sm py-1.5 pl-3 pr-8 rounded focus:outline-none cursor-pointer hover:bg-gray-50 transition-colors shadow-sm"
                  value={permission}
                  onChange={(e) => setPermission(e.target.value as 'Editor' | 'Viewer')}
                >
                  <option value="Viewer">Viewer</option>
                  <option value="Commenter">Commenter</option>
                  <option value="Editor">Editor</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between mt-2">
          <button 
            onClick={handleCopyLink}
            className="flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link2 className="w-4 h-4" />}
            <span>{copied ? 'Link copied!' : 'Copy link'}</span>
          </button>
          
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-full shadow-sm shadow-primary-500/30 transition-all hover:shadow-md"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
