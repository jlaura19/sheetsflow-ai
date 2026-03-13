import { useState } from 'react';
import { Plus, Wand2, FileText, Camera, UploadCloud } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MagicModal from '../ai/MagicModal';

const TopGallery = () => {
  const navigate = useNavigate();
  const [isMagicModalOpen, setIsMagicModalOpen] = useState(false);

  const handleCreateBlank = () => {
    // Navigate to a new workspace with a random ID
    const newId = Math.random().toString(36).substring(2, 9);
    navigate(`/workspace/${newId}`);
  };

  return (
    <>
      <div className="flex space-x-6 overflow-x-auto pb-4 hide-scrollbar">
        {/* Blank Spreadsheet Card */}
        <div 
          onClick={handleCreateBlank}
          className="flex flex-col flex-shrink-0 cursor-pointer group w-48"
        >
          <div className="h-36 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-lg transition-all duration-300 bg-white flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white to-primary-50 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Plus className="w-16 h-16 text-primary-500 transform group-hover:scale-110 transition-transform duration-300 z-10" />
          </div>
          <p className="mt-3 text-sm font-medium text-gray-700 text-center">Blank</p>
        </div>

        {/* AI Upload & Analyze Card */}
        <div 
          onClick={() => setIsMagicModalOpen(true)}
          className="flex flex-col flex-shrink-0 cursor-pointer group w-64"
        >
          <div className="h-36 border-2 border-dashed border-primary-300 relative rounded-lg bg-primary-50 hover:bg-primary-100 hover:border-primary-500 hover:shadow-lg transition-all duration-300 p-4 flex flex-col justify-center overflow-hidden">
            
            {/* Removed Magic Modal tag */}

            <div className="flex flex-col items-center z-10">
              <div className="flex space-x-2 text-primary-600 mb-2">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <Camera className="w-4 h-4" />
                </div>
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <Wand2 className="w-4 h-4" />
                </div>
              </div>
              
              <h3 className="text-gray-900 font-semibold mb-1 flex items-center">
                 <UploadCloud className="w-4 h-4 mr-2 text-primary-500" />
                 AI Upload & Analyze
              </h3>
              <p className="text-xs text-gray-500 text-center mt-1">
                Drop PDFs, DOCX, or Photos
              </p>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary-200 rounded-full mix-blend-multiply opacity-50 group-hover:bg-primary-300 transition-colors" />
          </div>
          {/* Removed Auto-Extract text */}
        </div>
      </div>
      
      {isMagicModalOpen && <MagicModal onClose={() => setIsMagicModalOpen(false)} />}
    </>
  );
};

export default TopGallery;
