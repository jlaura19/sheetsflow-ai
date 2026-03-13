import React from 'react';
import type { SpreadsheetFile } from '../../types';
import { FileSpreadsheet, MoreVertical, Users } from 'lucide-react';

const mockFiles: SpreadsheetFile[] = [
  {
    id: '1',
    name: 'Q3 Financial Projections',
    owner: 'me',
    lastAction: 'Edited yesterday',
    sharingStatus: 'Private',
    updatedAt: '2026-03-12T10:00:00Z',
  },
  {
    id: '2',
    name: 'Team Budget Outline',
    owner: 'Sarah Connor',
    lastAction: 'AI Extracted from PDF',
    sharingStatus: 'Shared',
    updatedAt: '2026-03-11T14:30:00Z',
  },
  {
    id: '3',
    name: 'Invoice Analysis (OCR)',
    owner: 'me',
    lastAction: 'AI Formulated',
    sharingStatus: 'Private',
    updatedAt: '2026-03-10T09:15:00Z',
  }
];

interface Props {
  viewMode: 'grid' | 'list';
  searchQuery?: string;
}

const RecentActivity: React.FC<Props> = ({ viewMode, searchQuery = '' }) => {
  const filteredFiles = mockFiles.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredFiles.map((file) => (
          <div key={file.id} className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer overflow-hidden group">
            <div className="h-32 bg-gray-50 border-b border-gray-100 p-4 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
               <FileSpreadsheet className="w-12 h-12 text-primary-200" />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-800 truncate mb-1">{file.name}</h3>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500 flex items-center">
                   {file.sharingStatus === 'Shared' && <Users className="w-3 h-3 mr-1" />}
                   {file.owner === 'me' ? 'Me' : file.owner}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div className="grid grid-cols-12 gap-4 border-b border-gray-200 bg-gray-50 px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
        <div className="col-span-6">Name</div>
        <div className="col-span-2">Owner</div>
        <div className="col-span-3">Last AI Action / Opened</div>
        <div className="col-span-1 text-right"></div>
      </div>
      
      <div className="divide-y divide-gray-100">
        {filteredFiles.map((file) => (
          <div 
            key={file.id} 
            className="grid grid-cols-12 gap-4 px-6 py-3 items-center hover:bg-slate-50 cursor-pointer transition-colors group"
          >
            <div className="col-span-6 flex items-center space-x-3">
              <div className="p-1.5 bg-green-50 rounded-md">
                <FileSpreadsheet className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-800 truncate group-hover:text-primary-600 transition-colors">
                {file.name}
              </span>
            </div>
            <div className="col-span-2 flex items-center">
               <span className="text-sm text-gray-600">
                 {file.owner === 'me' ? 'Me' : file.owner}
               </span>
            </div>
            <div className="col-span-3">
              <span className="text-sm text-gray-500">
                {file.lastAction}
              </span>
            </div>
            <div className="col-span-1 flex justify-end">
              <button className="text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-200 opacity-0 group-hover:opacity-100 transition-all">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
