import React from 'react';
import { TrendingUp, Users, BarChart3, Activity } from 'lucide-react';
import { formatNumber } from '../utils/mockData';

const MetricCards = ({ trends }) => {
  const totalVolume = trends.reduce((sum, t) => sum + t.volume, 0);
  const avgGrowth = (trends.reduce((sum, t) => sum + parseFloat(t.growth), 0) / trends.length).toFixed(1);
  
  const categoryCount = trends.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {});
  const mostActiveCategory = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  const metrics = [
    {
      title: 'Toplam Trend',
      value: trends.length,
      icon: TrendingUp,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Toplam Hacim',
      value: formatNumber(totalVolume),
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Ortalama Büyüme',
      value: `${avgGrowth}%`,
      icon: Activity,
      color: avgGrowth > 0 ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600',
      bgColor: avgGrowth > 0 ? 'bg-green-500/10' : 'bg-red-500/10',
    },
    {
      title: 'En Aktif Kategori',
      value: mostActiveCategory,
      icon: BarChart3,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fade-in">
      {metrics.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <div
            key={idx}
            className="card-hover group cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">{metric.title}</p>
                <h3 className="text-3xl font-bold mb-2">{metric.value}</h3>
              </div>
              <div className={`${metric.bgColor} p-3 rounded-lg group-hover:scale-110 transition-transform`}>
                <Icon className={`w-6 h-6 bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MetricCards;

