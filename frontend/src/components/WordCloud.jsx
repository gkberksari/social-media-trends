import React, { useEffect, useRef } from 'react';
import WordCloudLib from 'wordcloud';
import { Cloud } from 'lucide-react';

const WordCloud = ({ trend }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!trend || !trend.topWords || !canvasRef.current) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Canvas boyutunu ayarla
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = 320; // h-80 için sabit yükseklik
    }

    // WordCloud için veri formatını dönüştür
    const words = trend.topWords.map(item => [item.text, item.value]);

    // Mevcut çizimi temizle
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // WordCloud oluştur
    try {
      WordCloudLib(canvas, {
        list: words,
        gridSize: 8,
        weightFactor: (size) => {
          return Math.pow(size, 0.5) * (canvas.width / 1024);
        },
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontWeight: 'bold',
        color: () => {
          const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];
          return colors[Math.floor(Math.random() * colors.length)];
        },
        rotateRatio: 0.3,
        rotationSteps: 2,
        backgroundColor: 'transparent',
        shuffle: false,
        minSize: 12,
        drawOutOfBound: false,
      });
    } catch (error) {
      console.error('WordCloud error:', error);
    }

    // Cleanup function
    return () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [trend]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      if (!trend || !trend.topWords || !canvasRef.current) return;
      
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        
        // WordCloud'u yeniden çiz
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const words = trend.topWords.map(item => [item.text, item.value]);
        
        try {
          WordCloudLib(canvas, {
            list: words,
            gridSize: 8,
            weightFactor: (size) => {
              return Math.pow(size, 0.5) * (canvas.width / 1024);
            },
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontWeight: 'bold',
            color: () => {
              const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];
              return colors[Math.floor(Math.random() * colors.length)];
            },
            rotateRatio: 0.3,
            rotationSteps: 2,
            backgroundColor: 'transparent',
            shuffle: false,
            minSize: 12,
            drawOutOfBound: false,
          });
        } catch (error) {
          console.error('WordCloud resize error:', error);
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [trend]);

  if (!trend || !trend.topWords) {
    return (
      <div className="card h-96 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <Cloud className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Kelime bulutu için bir trend seçin</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card h-96 animate-slide-up">
      <h2 className="text-xl font-bold mb-4">☁️ Popüler Kelimeler</h2>
      <div ref={containerRef} className="h-80 w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full"
          style={{ maxHeight: '320px' }}
        />
      </div>
    </div>
  );
};

export default WordCloud;

