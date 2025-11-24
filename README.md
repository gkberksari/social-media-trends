# 📊 Sosyal Medya Trend Görselleştirme Dashboard

Modern ve interaktif bir sosyal medya trend analiz platformu.

## 🚀 Özellikler

- 📈 Gerçek zamanlı trend takibi
- 🗺️ Coğrafi dağılım haritası
- ☁️ Kelime bulutu görselleştirmesi
- 📊 İstatistiksel metrikler
- 🎨 Modern ve responsive tasarım
- 🌙 Dark theme

## 🛠️ Teknolojiler

**Frontend:**
- React + Vite
- Recharts (grafikler)
- react-wordcloud (kelime bulutu)
- react-simple-maps (dünya haritası)
- Tailwind CSS (styling)
- Lucide React (ikonlar)

**Backend:**
- Node.js + Express
- JSON veri depolama

## 📦 Kurulum

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🎯 Kullanım

1. Backend'i başlat (port 3001)
2. Frontend'i başlat (port 5173)
3. Tarayıcıdan `http://localhost:5173` adresini aç

## 📝 Proje Yapısı

```
social-media-trends/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/  # Tüm React bileşenleri
│   │   ├── services/    # API servisleri
│   │   └── utils/       # Yardımcı fonksiyonlar
│   └── package.json
├── backend/           # Node.js backend
│   ├── server.js
│   ├── data/
│   └── package.json
└── README.md
```

