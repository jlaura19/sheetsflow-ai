import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { TrendingUp, BarChart2, PieChart as PieIcon, X, ChevronDown, Sparkles } from 'lucide-react';

type ChartType = 'bar' | 'line' | 'pie';

interface Props {
  data: string[][];
  columns: string[];
  chartSuggestion?: ChartType;
  onClose: () => void;
}

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444'];

const ChartPanel: React.FC<Props> = ({ data, columns, chartSuggestion = 'bar', onClose }) => {
  const [chartType, setChartType] = useState<ChartType>(chartSuggestion);

  // Try to parse data into recharts format
  const chartData = data.slice(0, 20).map((row, i) => {
    const obj: Record<string, any> = { name: row[0] || `Row ${i + 1}` };
    columns.slice(1).forEach((col, j) => {
      const raw = row[j + 1]?.replace(/[^0-9.-]/g, '');
      obj[col] = raw ? parseFloat(raw) : 0;
    });
    return obj;
  });

  const numericKeys = columns.slice(1).filter(col =>
    chartData.some(d => typeof d[col] === 'number' && !isNaN(d[col]) && d[col] !== 0)
  );

  const chartButtons: { type: ChartType; label: string; icon: React.ReactNode }[] = [
    { type: 'bar', label: 'Bar', icon: <BarChart2 className="w-3.5 h-3.5" /> },
    { type: 'line', label: 'Line', icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { type: 'pie', label: 'Pie', icon: <PieIcon className="w-3.5 h-3.5" /> },
  ];

  const renderChart = () => {
    if (numericKeys.length === 0) {
      return (
        <div className="flex items-center justify-center h-full text-sm text-gray-400">
          No numeric data found to chart.
        </div>
      );
    }

    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 16, left: -20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              {numericKeys.map((key, i) => (
                <Bar key={key} dataKey={key} fill={COLORS[i % COLORS.length]} radius={[3, 3, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 16, left: -20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              {numericKeys.map((key, i) => (
                <Line key={key} type="monotone" dataKey={key} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 3 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
      case 'pie': {
        const pieKey = numericKeys[0];
        const pieData = chartData.slice(0, 8).map(d => ({ name: d.name, value: d[pieKey] || 0 }));
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="70%" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      }
      default: return null;
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-20 flex flex-col" style={{ height: '320px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <div className="p-1 bg-gradient-to-br from-primary-500 to-purple-600 rounded-md">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-800">AI Chart — Auto-generated</span>
        </div>
        <div className="flex items-center space-x-2">
          {/* Chart type switcher */}
          <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
            {chartButtons.map(btn => (
              <button
                key={btn.type}
                onClick={() => setChartType(btn.type)}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  chartType === btn.type
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            ))}
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Chart area */}
      <div className="flex-1 px-4 py-2">
        {renderChart()}
      </div>
    </div>
  );
};

export default ChartPanel;
