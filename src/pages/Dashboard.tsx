import { useState } from 'react';
import { Search, Grid, List as ListIcon } from 'lucide-react';
import TopGallery from '../components/dashboard/TopGallery';
import RecentActivity from '../components/dashboard/RecentActivity';

const Dashboard = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-y-auto">
      {/* Header Search Bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="max-w-3xl w-full">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border-transparent rounded-lg leading-5 bg-gray-100 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all duration-200"
              placeholder="Search in SheetsFlow"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4 ml-4">
           {/* Placeholder for User Profile / Login */}
           <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-bold border border-primary-200 cursor-pointer hover:bg-primary-200 transition-colors">
             J
           </div>
        </div>
      </header>

      <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
        {/* Top Gallery for New Files */}
        <section className="mb-10 animate-fade-in-up">
          <h2 className="text-xl font-medium text-gray-800 mb-4">Start a new spreadsheet</h2>
          <TopGallery />
        </section>

        {/* Recent Files */}
        <section className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-medium text-gray-800">Recent spreadsheets</h2>
            <div className="flex items-center bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
          <RecentActivity viewMode={viewMode} searchQuery={searchQuery} />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
