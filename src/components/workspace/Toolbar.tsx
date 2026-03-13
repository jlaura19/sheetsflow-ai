import { useState, useRef, useEffect } from 'react';

const menus = [
  { name: 'File', items: ['New', 'Open', 'Make a copy', 'Save as PDF', 'Save as CSV', 'Download'] },
  { name: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Find and replace'] },
  { name: 'View', items: ['Show', 'Freeze', 'Group', 'Zoom'] },
  { name: 'Insert', items: ['Cells', 'Rows', 'Columns', 'Sheet', 'Chart', 'Image'] },
  { name: 'Format', items: ['Theme', 'Number', 'Text', 'Alignment', 'Wrapping'] },
  { name: 'Data', items: ['Sort sheet', 'Create a filter', 'Data validation', 'Data cleanup'] },
  { name: 'Tools', items: ['Create a new form', 'Spelling', 'Notification rules'] },
  { name: 'Help', items: ['Search the menus', 'SheetsFlow Help', 'Training'] },
];

const Toolbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuAction = (item: string) => {
    setActiveMenu(null);
    if (item === 'Save as CSV' || item === 'Download') {
      window.dispatchEvent(new CustomEvent('toolbar-action', { detail: 'csv' }));
    } else {
      alert(`${activeMenu} -> ${item} functionality coming soon!`);
    }
  };

  return (
    <div ref={toolbarRef} className="flex space-x-1 mt-0.5 ml-1">
      {menus.map((menu) => (
        <div key={menu.name} className="relative">
          <button
            onClick={() => setActiveMenu(activeMenu === menu.name ? null : menu.name)}
            className={`px-2 py-1 text-[13px] rounded hover:bg-gray-100 transition-colors ${
              activeMenu === menu.name ? 'bg-gray-100' : 'text-gray-700'
            }`}
          >
            {menu.name}
          </button>
          
          {/* Dropdown Menu */}
          {activeMenu === menu.name && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded shadow-lg py-1.5 z-50">
              {menu.items.map((item, index) => (
                <button
                  key={index}
                  className="w-full text-left px-4 py-1.5 text-[13px] text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => handleMenuAction(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Toolbar;
