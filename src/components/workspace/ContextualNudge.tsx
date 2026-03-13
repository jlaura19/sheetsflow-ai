import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Calendar, DollarSign, Wand2 } from 'lucide-react';

interface Nudge {
  id: string;
  icon: React.ReactNode;
  title: string;
  message: string;
  action?: string;
}

interface Props {
  columns: string[];
  rows: string[][];
  fileName?: string;
  onAction: (action: string) => void;
}

const detectNudges = (columns: string[], rows: string[][], fileName: string): Nudge[] => {
  const nudges: Nudge[] = [];
  const allText = [...columns, ...rows.flat()].join(' ').toLowerCase();

  // Detect dates → suggest schedule tab / Gantt
  const hasDatePattern = allText.match(/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/);
  if (hasDatePattern) {
    nudges.push({
      id: 'gantt',
      icon: <Calendar className="w-4 h-4 text-blue-500" />,
      title: 'Timeline detected',
      message: 'Your data contains dates. Want me to create a Schedule tab with a timeline?',
      action: 'create_gantt',
    });
  }

  // Detect currency → suggest budget template
  const hasCurrency = allText.match(/\$|€|£|usd|eur|price|amount|cost|revenue|budget/);
  if (hasCurrency) {
    nudges.push({
      id: 'budget',
      icon: <DollarSign className="w-4 h-4 text-green-500" />,
      title: 'Financial data detected',
      message: 'I can add SUM, AVERAGE, and VARIANCE formulas automatically. Apply them?',
      action: 'apply_finance_formulas',
    });
  }

  // Intent prediction from filename
  const nameLower = fileName.toLowerCase();
  if (nameLower.includes('budget') || nameLower.includes('expense')) {
    nudges.push({
      id: 'intent_budget',
      icon: <Wand2 className="w-4 h-4 text-purple-500" />,
      title: 'Budget template detected',
      message: `"${fileName}" looks like a budget. I've pre-loaded budget-optimized formulas.`,
      action: 'load_budget_template',
    });
  } else if (nameLower.includes('report') || nameLower.includes('monthly')) {
    nudges.push({
      id: 'intent_report',
      icon: <TrendingUp className="w-4 h-4 text-orange-500" />,
      title: 'Report layout detected',
      message: 'Shall I add a "Trends" chart and a Summary tab for this report?',
      action: 'add_report_features',
    });
  }

  return nudges.slice(0, 2); // Max 2 nudges at a time
};

const ContextualNudge: React.FC<Props> = ({ columns, rows, fileName = '', onAction }) => {
  const [nudges, setNudges] = useState<Nudge[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (columns.length === 0) return;
    const detected = detectNudges(columns, rows, fileName);
    if (detected.length > 0) {
      setNudges(detected);
      // Delay to feel "smart" not instant
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, [columns, rows, fileName]);

  const activeNudges = nudges.filter(n => !dismissed.has(n.id));

  if (!visible || activeNudges.length === 0) return null;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex flex-col space-y-2 w-[460px] max-w-[90vw]">
      {activeNudges.map((nudge) => (
        <div
          key={nudge.id}
          className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 flex items-start space-x-3 animate-slide-down"
        >
          <div className="flex-shrink-0 mt-0.5 p-1.5 bg-gray-50 rounded-lg">
            {nudge.icon}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-gray-800">{nudge.title}</p>
            <p className="text-xs text-gray-600 mt-0.5 leading-snug">{nudge.message}</p>
            {nudge.action && (
              <button
                onClick={() => { onAction(nudge.action!); setDismissed(prev => new Set([...prev, nudge.id])); }}
                className="mt-2 text-xs font-semibold text-primary-600 hover:text-primary-700 hover:underline"
              >
                Yes, do it →
              </button>
            )}
          </div>
          <button
            onClick={() => setDismissed(prev => new Set([...prev, nudge.id]))}
            className="flex-shrink-0 text-gray-300 hover:text-gray-500 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ContextualNudge;
