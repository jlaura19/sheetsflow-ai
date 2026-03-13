import { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import jspreadsheet from 'jspreadsheet-ce';
import 'jspreadsheet-ce/dist/jspreadsheet.css';
import type { ProcessedData } from '../../lib/geminiClient';

interface Props {
  initialData?: ProcessedData;
  onEdit?: () => void;
}

export interface GridHandle {
  downloadCsv: (filename: string) => void;
  getData: () => any[][];
}

const SpreadsheetGrid = forwardRef<GridHandle, Props>(({ initialData, onEdit }, ref) => {
  const jref = useRef<HTMLDivElement>(null);
  
  // Format initialData into a 2D array if it exists
  const initialDataArray = initialData 
    ? [initialData.columns, ...initialData.rows]
    : [
        ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'G1', 'H1'],
        ['A2', 'B2', 'C2', 'D2', 'E2', 'F2', 'G2', 'H2'],
        ['A3', 'B3', 'C3', 'D3', 'E3', 'F3', 'G3', 'H3'],
        ['A4', 'B4', 'C4', 'D4', 'E4', 'F4', 'G4', 'H4'],
        ['A5', 'B5', 'C5', 'D5', 'E5', 'F5', 'G5', 'H5'],
      ];

  const [data] = useState(initialDataArray);
  const [tabs, setTabs] = useState(initialData?.suggestedTabs || ['Sheet1']);
  const jspreadsheetInstance = useRef<any>(null);

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    downloadCsv: (_filename: string) => {
      if (jspreadsheetInstance.current) {
         (jspreadsheetInstance.current as any).download(true); // Unfortunately jspreadsheet-ce v5 doesn't easily accept a filename arg in the simple download(true) call without a premium license plugin, but we use the ref.
      }
    },
    getData: () => {
      return jspreadsheetInstance.current ? (jspreadsheetInstance.current as any).getData() : [];
    }
  }), []);

  useEffect(() => {
    if (!jref.current) return;

    // Clear any previous instance
    jref.current.innerHTML = '';
    jspreadsheetInstance.current = null;

    // Initialize with v5 worksheets format
    try {
      jspreadsheetInstance.current = jspreadsheet(jref.current, {
        worksheets: [
          {
            data: data,
            minDimensions: [26, 100],
            defaultColWidth: 100,
            tableOverflow: true,
            tableWidth: '100%',
            tableHeight: '100%',
            rowResize: true,
            columnDrag: true,
            allowInsertColumn: true,
            allowManualInsertColumn: true,
            allowInsertRow: true,
            allowManualInsertRow: true,
            wordWrap: true,
          }
        ],
        onchange: (_instance: any, cell: any, _col: any, _row: any, value: any) => {
          if (onEdit) onEdit();
          if (initialData && value) {
            cell.style.color = '#b91c1c';
            cell.style.fontWeight = '500';
            cell.title = "Manually overriden from AI extraction";
          }
        }
      } as any);
    } catch(e) {
      console.error('jspreadsheet init error:', e);
    }

    const handleDownload = (e: any) => {
      if (e.detail === 'csv' && jspreadsheetInstance.current) {
        (jspreadsheetInstance.current as any).download();
      }
    };
    window.addEventListener('toolbar-action', handleDownload);
    
    return () => {
       window.removeEventListener('toolbar-action', handleDownload);
       try {
         if (jref.current) {
           jspreadsheet.destroy(jref.current as any, true);
         }
       } catch(e) {
         if (jref.current) jref.current.innerHTML = '';
       }
       jspreadsheetInstance.current = null;
    };
  }, [data, initialData]);

  return (
    <div className="w-full h-full flex flex-col relative group">
      <div className="flex-1 relative w-full overflow-hidden bg-white">
        <div ref={jref} className="absolute inset-0" />
      </div>
      {/* Tab Bar placeholder */}
      <div className="h-10 shrink-0 bg-[#f8f9fa] border-t border-gray-300 flex items-center px-4 z-10 hide-scrollbar overflow-x-auto space-x-1 shadow-sm">
        <button title="Add new sheet" className="text-gray-500 hover:bg-gray-200 p-1.5 rounded transition-colors mr-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        </button>
        {tabs.map((tab, idx) => (
          <button key={idx} className={`flex items-center space-x-2 px-4 py-1.5 text-sm font-medium rounded min-w-[80px] transition-colors ${idx === 0 ? 'bg-white border border-transparent shadow shadow-gray-200 text-gray-800' : 'hover:bg-gray-200 text-gray-600'}`}>
            {tab}
          </button>
        ))}
        <button 
          onClick={() => setTabs([...tabs, `Sheet${tabs.length + 1}`])}
          className="flex items-center space-x-2 px-3 py-1.5 hover:bg-gray-200 text-sm font-medium text-gray-600 rounded transition-colors ml-1"
        >
          +
        </button>
      </div>
    </div>
  );
});

export default SpreadsheetGrid;
