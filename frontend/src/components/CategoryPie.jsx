import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const CategoryPie = ({ trends }) => {
  const categoryData = trends.reduce((acc, trend) => {
    const existing = acc.find(item => item.name === trend.category);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: trend.category, value: 1 });
    }
    return acc;
  }, []);

  const COLORS = {
    'Sports': '#3b82f6',
    'Technology': '#8b5cf6',
    'Entertainment': '#ec4899',
    'Politics': '#ef4444',
    'News': '#f59e0b',
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-card border border-dark-border p-3 rounded-lg shadow-lg">
          <p className="text-sm font-medium">{payload[0].name}</p>
          <p className="text-lg font-bold text-blue-400">
            {payload[0].value} trends
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card h-96 animate-slide-up">
      <h2 className="text-xl font-bold mb-4">📊 Kategori Dağılımı</h2>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#64748b'} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryPie;

