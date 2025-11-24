import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatNumber, getGrowthColor, getCategoryColor } from '../utils/mockData';

const TrendingList = ({ trends, onSelect, selected }) => {
  const sortedTrends = [...trends].sort((a, b) => b.volume - a.volume).slice(0, 10);

  const getGrowthIcon = (growth) => {
    const growthNum = parseFloat(growth);
    if (growthNum > 0) return <TrendingUp className="w-4 h-4" />;
    if (growthNum < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  return (
    <div className="card h-full">
      <h2 className="text-xl font-bold mb-4 gradient-text">🔥 En Popüler Trendler</h2>
      <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
        {sortedTrends.map((trend, idx) => (
          <div
            key={trend.id}
            onClick={() => onSelect(trend)}
            className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
              selected?.id === trend.id
                ? 'bg-blue-500/20 border border-blue-500'
                : 'bg-dark-bg hover:bg-dark-card border border-transparent'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold truncate">{trend.name}</h3>
                  <span className={`px-2 py-0.5 text-xs rounded-full ${getCategoryColor(trend.category)} bg-opacity-20`}>
                    {trend.category}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">
                    {formatNumber(trend.volume)} mentions
                  </span>
                  <div className={`flex items-center gap-1 ${getGrowthColor(trend.growth)}`}>
                    {getGrowthIcon(trend.growth)}
                    <span className="font-medium">{Math.abs(trend.growth)}%</span>
                  </div>
                </div>

                {/* Sentiment bar */}
                <div className="mt-2 h-1.5 bg-gray-700 rounded-full overflow-hidden flex">
                  <div
                    className="bg-green-500"
                    style={{ width: `${trend.sentiment.positive}%` }}
                  />
                  <div
                    className="bg-yellow-500"
                    style={{ width: `${trend.sentiment.neutral}%` }}
                  />
                  <div
                    className="bg-red-500"
                    style={{ width: `${trend.sentiment.negative}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingList;

