import React, { useState, useEffect } from 'react';
import { RefreshCw, Search, Filter, Sparkles } from 'lucide-react';
import MetricCards from './components/MetricCards';
import TrendingList from './components/TrendingList';
import TrendChart from './components/TrendChart';
import WorldMap from './components/WorldMap';
import WordCloud from './components/WordCloud';
import CategoryPie from './components/CategoryPie';
import { trendService } from './services/api';
import { generateMockTrends } from './utils/mockData';

function App() {
  const [trends, setTrends] = useState([]);
  const [filteredTrends, setFilteredTrends] = useState([]);
  const [selectedTrend, setSelectedTrend] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [useBackend, setUseBackend] = useState(true);

  const categories = ['all', 'Sports', 'Technology', 'Entertainment', 'Politics', 'News'];

  // İlk yükleme
  useEffect(() => {
    loadTrends();
  }, []);

  // Filtreleme
  useEffect(() => {
    let filtered = [...trends];

    // Kategori filtresi
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }

    // Arama filtresi
    if (searchQuery) {
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTrends(filtered);
  }, [trends, selectedCategory, searchQuery]);

  // Auto-refresh (her 30 saniye)
  useEffect(() => {
    const interval = setInterval(() => {
      if (useBackend) {
        loadTrends(true);
      } else {
        // Fake update for mock data
        setTrends(prev => prev.map(t => ({
          ...t,
          volume: t.volume + Math.floor(Math.random() * 5000) - 2000,
          growth: (parseFloat(t.growth) + (Math.random() * 2 - 1)).toFixed(1),
        })));
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [useBackend]);

  const loadTrends = async (silent = false) => {
    if (!silent) setLoading(true);

    try {
      if (useBackend) {
        const data = await trendService.getAllTrends();
        setTrends(data.trends);
        setLastUpdated(new Date(data.lastUpdated));
      } else {
        // Fallback to mock data
        const mockData = generateMockTrends();
        setTrends(mockData);
        setLastUpdated(new Date());
      }
    } catch (error) {
      console.error('Backend error, using mock data:', error);
      setUseBackend(false);
      const mockData = generateMockTrends();
      setTrends(mockData);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await loadTrends();
    setSelectedTrend(null);
  };

  const handleTrendSelect = (trend) => {
    setSelectedTrend(trend);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Trendler yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-white p-4 md:p-6">
      {/* Header */}
      <header className="mb-8 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold gradient-text flex items-center gap-3">
              <Sparkles className="w-8 h-8" />
              Social Media Trends
            </h1>
            <p className="text-gray-400 mt-2">
              Gerçek zamanlı sosyal medya trend analizi
              {lastUpdated && (
                <span className="ml-2 text-sm">
                  • Son güncelleme: {lastUpdated.toLocaleTimeString('tr-TR')}
                </span>
              )}
              {!useBackend && (
                <span className="ml-2 text-yellow-400 text-sm">
                  • Demo Mode
                </span>
              )}
            </p>
          </div>

          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            Yenile
          </button>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Trend ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-dark-card border border-dark-border rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-3 bg-dark-card border border-dark-border rounded-lg focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer min-w-[200px]"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'Tüm Kategoriler' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Metrics */}
      <MetricCards trends={filteredTrends} />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-6">
          <TrendChart trend={selectedTrend} />
          <WorldMap trend={selectedTrend} />
        </div>

        {/* Right Column - Trending List */}
        <div className="lg:col-span-1">
          <TrendingList
            trends={filteredTrends}
            onSelect={handleTrendSelect}
            selected={selectedTrend}
          />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <WordCloud trend={selectedTrend} />
        <CategoryPie trends={filteredTrends} />
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-400 text-sm">
        <p>© 2024 Social Media Trends Dashboard • Made with ❤️ using React + Vite</p>
      </footer>
    </div>
  );
}

export default App;

