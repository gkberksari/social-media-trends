import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

const TrendChart = ({ trend }) => {
  if (!trend) {
    return (
      <div className="card mb-6 h-80 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Bir trend seçin</p>
        </div>
      </div>
    );
  }

  const data = trend.timeline.map(t => ({
    hour: `${t.hour}:00`,
    mentions: t.count,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-card border border-dark-border p-3 rounded-lg shadow-lg">
          <p className="text-sm text-gray-400">{payload[0].payload.hour}</p>
          <p className="text-lg font-bold text-blue-400">
            {payload[0].value.toLocaleString()} mentions
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card mb-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold">{trend.name}</h2>
          <p className="text-sm text-gray-400">Son 24 Saat - Zaman Çizelgesi</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Toplam Hacim</p>
          <p className="text-2xl font-bold text-blue-400">
            {trend.volume.toLocaleString()}
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="hour" 
            stroke="#64748b"
            tick={{ fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#64748b"
            tick={{ fill: '#94a3b8' }}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="mentions"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6, fill: '#60a5fa' }}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Sentiment Info */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center p-2 bg-green-500/10 rounded-lg">
          <p className="text-sm text-gray-400">Pozitif</p>
          <p className="text-xl font-bold text-green-400">{trend.sentiment.positive}%</p>
        </div>
        <div className="text-center p-2 bg-yellow-500/10 rounded-lg">
          <p className="text-sm text-gray-400">Nötr</p>
          <p className="text-xl font-bold text-yellow-400">{trend.sentiment.neutral}%</p>
        </div>
        <div className="text-center p-2 bg-red-500/10 rounded-lg">
          <p className="text-sm text-gray-400">Negatif</p>
          <p className="text-xl font-bold text-red-400">{trend.sentiment.negative}%</p>
        </div>
      </div>
    </div>
  );
};

export default TrendChart;

