import { FileSpreadsheet, Plus, Trash2, Home, Settings, Users, LogOut, User as UserIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleCreateNew = () => {
    const newId = Math.random().toString(36).substring(2, 9);
    navigate(`/workspace/${newId}`);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shadow-sm z-10">
      <div className="p-4 flex items-center space-x-2 border-b border-gray-100">
        <div className="bg-primary-500 p-1.5 rounded-lg text-white">
          <FileSpreadsheet className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">SheetsFlow AI</h1>
      </div>

      <div className="p-4">
        <button 
          onClick={handleCreateNew}
          className="w-full bg-white border border-gray-200 rounded-full py-3 px-4 flex items-center shadow-sm hover:shadow-md transition-shadow duration-200 text-gray-700 font-medium group"
        >
          <Plus className="w-5 h-5 mr-3 text-red-500 group-hover:scale-110 transition-transform" />
          New
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        <Link to="/dashboard" className="flex items-center space-x-3 px-3 py-2.5 bg-primary-50 text-primary-600 rounded-r-full font-medium">
          <Home className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <button 
          onClick={() => alert('Shared files view coming soon!')}
          className="w-full flex items-center space-x-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-r-full font-medium transition-colors"
        >
          <Users className="w-5 h-5" />
          <span>Shared with me</span>
        </button>
      </nav>

      {/* User Section */}
      <div className="mx-3 mb-2 p-3 bg-gray-50 rounded-2xl flex items-center space-x-3 border border-gray-100">
        <div className="bg-gray-200 p-2 rounded-full">
          <UserIcon className="w-5 h-5 text-gray-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-gray-800 truncate">{user?.email?.split('@')[0] || 'User'}</p>
          <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
        </div>
      </div>

      <div className="p-3 border-t border-gray-200 space-y-1">
        <div 
          className="flex items-center space-x-3 px-3 py-2.5 text-gray-600 hover:bg-red-50 hover:text-red-500 rounded-r-full font-medium transition-colors cursor-pointer border-2 border-transparent hover:border-red-200 border-dashed"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            console.log("Dropped file to trash");
          }}
        >
          <Trash2 className="w-5 h-5" />
          <span>Trash</span>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3 py-2.5 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-r-full font-medium transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
        <button 
          onClick={() => alert('Settings coming soon!')}
          className="w-full flex items-center space-x-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-r-full font-medium transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
