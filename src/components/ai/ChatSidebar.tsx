import { useState, useRef, useEffect } from 'react';
import { X, Send, Paperclip, Bot, User, FileText, Image, Loader2, Sparkles } from 'lucide-react';
import { analyzeFileWithGemini, sendChatMessage, type ProcessedData } from '../../lib/geminiClient';

interface Message {
  role: 'ai' | 'user';
  content: string;
  attachment?: { name: string; type: string };
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDataLoaded?: (data: any) => void;
  gridData?: ProcessedData;
}

const SUGGESTIONS = [
  "Summarize this sheet",
  "Find totals in column B",
  "Detect anomalies in my data",
  "Suggest a chart type",
];

const ChatSidebar: React.FC<Props> = ({ isOpen, onClose, onDataLoaded, gridData }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'ai', 
      content: "👋 Hi! I'm your proactive AI assistant. I can extract data from files, write formulas, detect anomalies, or suggest charts. What would you like to do?" 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile(file);
      setInputValue(`Analyze this file: ${file.name}`);
    }
  };

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text && !attachedFile) return;

    const userMsg: Message = {
      role: 'user',
      content: text || `Analyzing: ${attachedFile?.name}`,
      attachment: attachedFile ? { name: attachedFile.name, type: attachedFile.type } : undefined,
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);
    const fileToProcess = attachedFile;
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';

    try {
      if (fileToProcess) {
        // Use Gemini to analyze the file
        const result = await analyzeFileWithGemini(fileToProcess);
        if (onDataLoaded) onDataLoaded(result);
        setMessages(prev => [...prev, {
          role: 'ai',
          content: `✅ I've extracted **${result.columns.length} columns** and **${result.rows.length} rows** from *${fileToProcess.name}*. The spreadsheet has been updated!\n\nSuggested tabs: ${result.suggestedTabs.join(', ')}`
        }]);
      } else {
        // Conversational AI response using Gemini
        const reply = await sendChatMessage(text, gridData);
        setMessages(prev => [...prev, {
          role: 'ai',
          content: reply
        }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'ai',
        content: '❌ Something went wrong. Please check that the backend server is running.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="w-3.5 h-3.5" />;
    return <FileText className="w-3.5 h-3.5" />;
  };

  return (
    <div 
      className={`fixed top-0 right-0 h-full z-50 transform transition-all duration-300 ease-in-out border-l border-gray-200 shadow-2xl flex flex-col bg-white ${
        isOpen ? 'w-96 translate-x-0' : 'w-96 translate-x-full pointer-events-none'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-purple-50 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 text-sm">AI Assistant</h2>
            <p className="text-[10px] text-gray-500">Powered by Gemini</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-black/5 rounded-full transition-colors">
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex items-start space-x-2 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
              msg.role === 'ai' 
                ? 'bg-gradient-to-br from-primary-500 to-purple-600'
                : 'bg-gray-200'
            }`}>
              {msg.role === 'ai' 
                ? <Bot className="w-3.5 h-3.5 text-white" />
                : <User className="w-3.5 h-3.5 text-gray-600" />
              }
            </div>
            <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              {/* Attachment badge */}
              {msg.attachment && (
                <div className="flex items-center space-x-1 mb-1 text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {getFileIcon(msg.attachment.type)}
                  <span className="truncate max-w-[160px]">{msg.attachment.name}</span>
                </div>
              )}
              <div className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-primary-500 text-white rounded-br-none shadow-sm' 
                  : 'bg-white text-gray-800 rounded-bl-none border border-gray-200 shadow-sm'
              }`}>
                {msg.content.split(/(\*\*.*?\*\*)/).map((part, i) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
                  }
                  return <span key={i}>{part}</span>;
                })}
              </div>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex items-start space-x-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion chips */}
      {messages.length < 3 && (
        <div className="px-4 py-2 bg-white border-t border-gray-100 flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => { setInputValue(s); textareaRef.current?.focus(); }}
              className="text-xs px-3 py-1 rounded-full border border-primary-200 text-primary-600 bg-primary-50 hover:bg-primary-100 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Attached file preview */}
      {attachedFile && (
        <div className="px-4 py-2 bg-blue-50 border-t border-blue-100 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-blue-700">
            {getFileIcon(attachedFile.type)}
            <span className="truncate max-w-[250px] font-medium">{attachedFile.name}</span>
          </div>
          <button onClick={() => { setAttachedFile(null); setInputValue(''); }} className="text-blue-400 hover:text-blue-600">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-200 flex-shrink-0">
        <div className="bg-gray-50 rounded-2xl border border-gray-200 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all overflow-hidden">
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your data, formulas, or upload a file..."
            rows={3}
            className="w-full bg-transparent px-4 pt-3 pb-1 text-sm resize-none focus:outline-none text-gray-800 placeholder-gray-400"
          />
          <div className="flex items-center justify-between px-3 pb-2">
            <div className="flex items-center space-x-1">
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                id="chat-file-input"
                accept="image/*,.pdf,.doc,.docx,.csv,.xlsx,.txt"
                onChange={handleFileAttach}
              />
              <label
                htmlFor="chat-file-input"
                className="flex items-center space-x-1.5 text-xs text-gray-500 hover:text-primary-600 cursor-pointer px-2.5 py-1 rounded-lg hover:bg-primary-50 transition-colors"
                title="Attach file"
              >
                <Paperclip className="w-3.5 h-3.5" />
                <span>Attach</span>
              </label>
            </div>
            <button
              onClick={handleSend}
              disabled={(!inputValue.trim() && !attachedFile) || isLoading}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                (inputValue.trim() || attachedFile) && !isLoading
                  ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-sm'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>Send</span>
            </button>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-2">Press Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
};

export default ChatSidebar;
