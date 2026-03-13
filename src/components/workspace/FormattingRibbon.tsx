import React, { useState } from 'react';
import { 
  Undo2, Redo2, Printer, PaintRoller,
  Bold, Italic, Strikethrough, 
  AlignLeft, AlignVerticalJustifyCenter, AlignVerticalJustifyEnd,
  WrapText, Link, TableProperties, Filter, Sigma,
  ChevronDown, Merge, LayoutGrid
} from 'lucide-react';

const ToolBtn = ({ children, title, active = false, onClick }: { children: React.ReactNode; title?: string; active?: boolean; onClick?: () => void }) => (
  <button
    title={title}
    onClick={onClick}
    className={`flex items-center justify-center w-7 h-7 rounded text-gray-700 hover:bg-gray-200 transition-colors text-sm flex-shrink-0 ${active ? 'bg-blue-100 text-blue-700' : ''}`}
  >
    {children}
  </button>
);

const Divider = () => <div className="w-px h-5 bg-gray-300 mx-1 flex-shrink-0" />;

const FormattingRibbon = () => {
  const [fontSize, setFontSize] = useState(10);
  const [fontFamily, setFontFamily] = useState('Default');
  const [zoom, setZoom] = useState(100);
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [strike, setStrike] = useState(false);

  return (
    <div className="flex flex-col border-b border-gray-200 bg-[#f8f9fa]">
      <div className="flex items-center px-2 py-1 space-x-0.5 overflow-x-auto hide-scrollbar">

        {/* Undo / Redo / Print / Paintbrush */}
        <ToolBtn title="Undo (Ctrl+Z)"><Undo2 className="w-3.5 h-3.5" /></ToolBtn>
        <ToolBtn title="Redo (Ctrl+Y)"><Redo2 className="w-3.5 h-3.5" /></ToolBtn>
        <ToolBtn title="Print (Ctrl+P)"><Printer className="w-3.5 h-3.5" /></ToolBtn>
        <ToolBtn title="Paint format"><PaintRoller className="w-3.5 h-3.5" /></ToolBtn>

        <Divider />

        {/* Zoom */}
        <div className="flex items-center space-x-0.5">
          <select
            value={`${zoom}%`}
            onChange={(e) => setZoom(parseInt(e.target.value))}
            className="bg-transparent text-xs hover:bg-gray-200 rounded px-1 py-0.5 outline-none cursor-pointer w-16 flex-shrink-0"
          >
            {[50, 75, 90, 100, 125, 150, 200].map(z => (
              <option key={z} value={z}>{z}%</option>
            ))}
          </select>
        </div>

        <Divider />

        {/* Number format */}
        <ToolBtn title="Format as currency">$</ToolBtn>
        <ToolBtn title="Format as percent">%</ToolBtn>
        <ToolBtn title="Decrease decimal places"><span className="text-[11px] font-mono">.0</span></ToolBtn>
        <ToolBtn title="Increase decimal places"><span className="text-[11px] font-mono">.00</span></ToolBtn>
        <button
          className="flex items-center h-7 px-1.5 rounded text-xs text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0"
          title="More number formats"
        >
          123 <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        <Divider />

        {/* Font family */}
        <div className="flex items-center">
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
            className="bg-transparent text-xs hover:bg-gray-200 rounded px-1 py-0.5 outline-none cursor-pointer w-28 flex-shrink-0"
          >
            {['Default', 'Arial', 'Inter', 'Roboto', 'Courier New', 'Times New Roman'].map(f => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>

        <Divider />

        {/* Font size */}
        <div className="flex items-center space-x-0.5 flex-shrink-0">
          <button
            onClick={() => setFontSize(s => Math.max(6, s - 1))}
            className="w-5 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-sm"
          >−</button>
          <input
            type="number"
            value={fontSize}
            min={6} max={96}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-8 text-center text-xs border border-gray-300 bg-white rounded outline-none py-0.5 hover:border-gray-400 focus:border-blue-400"
          />
          <button
            onClick={() => setFontSize(s => Math.min(96, s + 1))}
            className="w-5 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-sm"
          >+</button>
        </div>

        <Divider />

        {/* Bold / Italic / Strikethrough / Text color / Fill color */}
        <ToolBtn title="Bold (Ctrl+B)" active={bold} onClick={() => setBold(!bold)}>
          <Bold className="w-3.5 h-3.5" />
        </ToolBtn>
        <ToolBtn title="Italic (Ctrl+I)" active={italic} onClick={() => setItalic(!italic)}>
          <Italic className="w-3.5 h-3.5" />
        </ToolBtn>
        <ToolBtn title="Strikethrough (Alt+Shift+5)" active={strike} onClick={() => setStrike(!strike)}>
          <Strikethrough className="w-3.5 h-3.5" />
        </ToolBtn>

        {/* Text color */}
        <div className="relative flex-shrink-0">
          <button className="w-7 h-7 flex flex-col items-center justify-center rounded hover:bg-gray-200 transition-colors gap-0.5" title="Text color">
            <span className="text-[11px] font-bold leading-none">A</span>
            <div className="w-4 h-1 bg-red-500 rounded-sm" />
          </button>
        </div>

        {/* Fill color */}
        <div className="relative flex-shrink-0">
          <button className="w-7 h-7 flex flex-col items-center justify-center rounded hover:bg-gray-200 transition-colors gap-0.5" title="Fill color">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current"><path d="M14 10c0 2.2-1.8 4-4 4s-4-1.8-4-4c0-1.5.9-2.8 2-3.5L10 1l2 5.5c1.1.7 2 2 2 3.5z"/></svg>
            <div className="w-4 h-1 bg-yellow-400 rounded-sm" />
          </button>
        </div>

        <Divider />

        {/* Borders */}
        <button className="flex items-center h-7 px-1 rounded text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0" title="Borders">
          <LayoutGrid className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        {/* Merge cells */}
        <button className="flex items-center h-7 px-1 rounded text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0" title="Merge cells">
          <Merge className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        <Divider />

        {/* Horizontal align */}
        <button className="flex items-center h-7 px-1 rounded text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0" title="Horizontal align">
          <AlignLeft className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        {/* Vertical align */}
        <button className="flex items-center h-7 px-1 rounded text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0" title="Vertical align">
          <AlignVerticalJustifyCenter className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        {/* Text wrap */}
        <button className="flex items-center h-7 px-1 rounded text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0" title="Text wrapping">
          <WrapText className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        {/* Text rotation */}
        <button className="flex items-center h-7 px-1 rounded text-gray-700 hover:bg-gray-200 transition-colors flex-shrink-0" title="Text rotation">
          <AlignVerticalJustifyEnd className="w-3.5 h-3.5" />
          <ChevronDown className="w-3 h-3 ml-0.5" />
        </button>

        <Divider />

        {/* Link */}
        <ToolBtn title="Insert link (Ctrl+K)"><Link className="w-3.5 h-3.5" /></ToolBtn>

        {/* Comment */}
        <ToolBtn title="Insert comment (Ctrl+Alt+M)"><TableProperties className="w-3.5 h-3.5" /></ToolBtn>

        {/* Filter */}
        <ToolBtn title="Create a filter"><Filter className="w-3.5 h-3.5" /></ToolBtn>

        {/* Functions */}
        <ToolBtn title="Functions"><Sigma className="w-3.5 h-3.5" /></ToolBtn>

      </div>

      {/* Cell reference + Formula bar row */}
      <div className="flex items-center px-2 py-0.5 border-t border-gray-200 bg-white space-x-1">
        <input
          type="text"
          defaultValue="A1"
          className="w-14 text-xs text-center border border-gray-300 rounded px-1 py-0.5 outline-none hover:border-gray-400 focus:border-blue-400 font-mono flex-shrink-0"
          title="Cell reference"
        />
        <div className="flex items-center px-1 text-gray-400 flex-shrink-0">
          <span className="text-xs font-medium">fx</span>
        </div>
        <input
          type="text"
          placeholder="Enter formula or value"
          className="flex-1 text-xs border-0 outline-none bg-transparent text-gray-800 font-mono placeholder:text-gray-300"
          title="Formula bar"
        />
      </div>
    </div>
  );
};

export default FormattingRibbon;
