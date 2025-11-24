const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock data generator
const generateMockTrends = () => {
  const categories = ['Sports', 'Technology', 'Entertainment', 'Politics', 'News'];
  const trendNames = [
    '#SuperBowl', '#AI', '#Oscar2024', '#Elections2024',
    'Taylor Swift', '#Bitcoin', '#WorldCup', 'Elon Musk',
    '#ClimateChange', '#SpaceX', '#iPhone16', '#Netflix',
    '#Gaming', '#Crypto', '#FIFA', '#Olympics'
  ];

  const generateTimeline = () => {
    return Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      count: Math.floor(Math.random() * 30000) + 5000
    }));
  };

  const generateGeography = () => {
    const countries = [
      { code: 'US', name: 'United States' },
      { code: 'GB', name: 'United Kingdom' },
      { code: 'CA', name: 'Canada' },
      { code: 'TR', name: 'Turkey' },
      { code: 'DE', name: 'Germany' },
      { code: 'FR', name: 'France' },
      { code: 'BR', name: 'Brazil' },
      { code: 'JP', name: 'Japan' },
      { code: 'AU', name: 'Australia' },
      { code: 'IN', name: 'India' }
    ];

    return countries.map(country => ({
      ...country,
      count: Math.floor(Math.random() * 100000) + 10000
    }));
  };

  const generateRelatedTags = (name) => {
    const allTags = ['#viral', '#trending', '#breakingnews', '#hot', '#popular', 
                     '#live', '#update', '#news', '#sports', '#tech'];
    return allTags.sort(() => 0.5 - Math.random()).slice(0, 5);
  };

  const generateTopWords = () => {
    const words = ['amazing', 'incredible', 'breaking', 'live', 'update', 'new', 
                   'winning', 'epic', 'awesome', 'trending', 'viral', 'record',
                   'historic', 'champion', 'victory', 'goal', 'score', 'game'];
    return words.slice(0, 12).map(word => ({
      text: word,
      value: Math.floor(Math.random() * 5000) + 1000
    }));
  };

  return trendNames.map((name, idx) => {
    const volume = Math.floor(Math.random() * 500000) + 50000;
    const positive = Math.floor(Math.random() * 40) + 40;
    const neutral = Math.floor(Math.random() * 30) + 20;
    const negative = 100 - positive - neutral;

    return {
      id: idx + 1,
      name,
      category: categories[Math.floor(Math.random() * categories.length)],
      volume,
      growth: (Math.random() * 60 - 10).toFixed(1),
      sentiment: {
        positive,
        neutral,
        negative
      },
      timeline: generateTimeline(),
      geography: generateGeography(),
      relatedHashtags: generateRelatedTags(name),
      topWords: generateTopWords(),
      updatedAt: new Date().toISOString()
    };
  });
};

// In-memory data store
let trendsData = {
  trends: generateMockTrends(),
  lastUpdated: new Date().toISOString()
};

// Routes
app.get('/api/trends', (req, res) => {
  const { category, search, sort } = req.query;
  let filteredTrends = [...trendsData.trends];

  // Category filter
  if (category && category !== 'all') {
    filteredTrends = filteredTrends.filter(t => 
      t.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Search filter
  if (search) {
    filteredTrends = filteredTrends.filter(t =>
      t.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Sort
  if (sort === 'volume') {
    filteredTrends.sort((a, b) => b.volume - a.volume);
  } else if (sort === 'growth') {
    filteredTrends.sort((a, b) => parseFloat(b.growth) - parseFloat(a.growth));
  }

  res.json({
    trends: filteredTrends,
    lastUpdated: trendsData.lastUpdated,
    total: filteredTrends.length
  });
});

app.get('/api/trends/:id', (req, res) => {
  const trend = trendsData.trends.find(t => t.id === parseInt(req.params.id));
  if (trend) {
    res.json(trend);
  } else {
    res.status(404).json({ error: 'Trend not found' });
  }
});

// Refresh endpoint (yeni mock data üret)
app.post('/api/refresh', (req, res) => {
  trendsData = {
    trends: generateMockTrends(),
    lastUpdated: new Date().toISOString()
  };
  res.json({ message: 'Data refreshed', lastUpdated: trendsData.lastUpdated });
});

// Update trends periodically (her 30 saniyede bir)
setInterval(() => {
  trendsData.trends = trendsData.trends.map(trend => ({
    ...trend,
    volume: trend.volume + Math.floor(Math.random() * 5000) - 2000,
    growth: (parseFloat(trend.growth) + (Math.random() * 4 - 2)).toFixed(1),
    timeline: trend.timeline.map((t, idx) => ({
      ...t,
      count: idx === 23 ? Math.floor(Math.random() * 30000) + 5000 : t.count
    }))
  }));
  trendsData.lastUpdated = new Date().toISOString();
}, 30000);

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 Total trends: ${trendsData.trends.length}`);
});

