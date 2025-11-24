// Mock data generator - Backend kullanılamadığında fallback
export const generateMockTrends = () => {
  const categories = ['Sports', 'Technology', 'Entertainment', 'Politics', 'News'];
  const trendNames = [
    '#SuperBowl', '#AI', '#Oscar2024', '#Elections2024',
    'Taylor Swift', '#Bitcoin', '#WorldCup', 'Elon Musk',
    '#ClimateChange', '#SpaceX', '#iPhone16', '#Netflix',
    '#Gaming', '#Crypto', '#FIFA', '#Olympics'
  ];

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
                 'winning', 'epic', 'awesome', 'trending', 'viral', 'record'];
  return words.map(word => ({
    text: word,
    value: Math.floor(Math.random() * 5000) + 1000
  }));
};

export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const getGrowthColor = (growth) => {
  const growthNum = parseFloat(growth);
  if (growthNum > 0) return 'text-green-400';
  if (growthNum < 0) return 'text-red-400';
  return 'text-gray-400';
};

export const getCategoryColor = (category) => {
  const colors = {
    'Sports': 'bg-blue-500',
    'Technology': 'bg-purple-500',
    'Entertainment': 'bg-pink-500',
    'Politics': 'bg-red-500',
    'News': 'bg-yellow-500'
  };
  return colors[category] || 'bg-gray-500';
};

