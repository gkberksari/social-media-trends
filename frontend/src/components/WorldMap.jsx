import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { Globe } from 'lucide-react';

// Yerel TopoJSON dosyası (public klasöründe)
const geoUrl = "/world-110m.json";

const WorldMap = ({ trend }) => {
  const [tooltipContent, setTooltipContent] = useState('');

  if (!trend) {
    return (
      <div className="card mb-6 h-72 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <Globe className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Coğrafi dağılım için bir trend seçin</p>
        </div>
      </div>
    );
  }

  const getCountryColor = (countryData) => {
    if (!countryData) return '#1e293b';
    
    const maxCount = Math.max(...trend.geography.map(g => g.count));
    const intensity = countryData.count / maxCount;
    
    // Blue gradient based on intensity
    const r = Math.floor(59 + (130 - 59) * intensity);
    const g = Math.floor(130 + (202 - 130) * intensity);
    const b = Math.floor(246);
    
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="card mb-6 animate-slide-up">
      <h2 className="text-xl font-bold mb-4">🌍 Coğrafi Dağılım</h2>
      
      <div className="relative" style={{ height: '280px', overflow: 'hidden' }}>
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 100,
          }}
          style={{
            width: '100%',
            height: '100%',
          }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                // Ülke ismini al (world-atlas formatında name property'si var)
                const countryName = geo.properties.name || geo.properties.NAME || geo.properties.NAME_LONG;
                
                // MockData'daki ülke isimlerine göre eşleştir
                const countryData = trend.geography.find(g => {
                  // Tam isim eşleşmesi
                  if (g.name === countryName) return true;
                  // Kısmi eşleşme (örn: "United States" vs "United States of America")
                  if (countryName && g.name && 
                      (countryName.includes(g.name) || g.name.includes(countryName))) return true;
                  // ISO kod eşleşmesi (eğer varsa)
                  const countryCode = geo.properties.ISO_A2 || geo.properties.iso_a2 || geo.properties.ISO_A2_EH;
                  return g.code === countryCode;
                });
                
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={getCountryColor(countryData)}
                    stroke="#334155"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { fill: '#60a5fa', outline: 'none', cursor: 'pointer' },
                      pressed: { outline: 'none' },
                    }}
                    onMouseEnter={() => {
                      if (countryData) {
                        setTooltipContent(`${countryData.name}: ${countryData.count.toLocaleString()}`);
                      }
                    }}
                    onMouseLeave={() => {
                      setTooltipContent('');
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>

        {tooltipContent && (
          <div className="absolute top-4 left-4 bg-dark-card border border-dark-border px-4 py-2 rounded-lg shadow-lg">
            <p className="text-sm font-medium">{tooltipContent}</p>
          </div>
        )}
      </div>

      {/* Top Countries List */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {trend.geography.slice(0, 6).map((country, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 bg-dark-bg rounded">
            <span className="text-sm text-gray-400">{country.name}</span>
            <span className="text-sm font-bold text-blue-400">
              {(country.count / 1000).toFixed(1)}K
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorldMap;

