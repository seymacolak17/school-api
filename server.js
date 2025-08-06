const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const levelsRouter = require('./routes/levels');
const videosRouter = require('./routes/videos');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet()); 
app.use(cors()); 
app.use(morgan('combined')); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Bilfen Okul API - Hoş Geldiniz',
    version: '1.0.0',
    endpoints: {
      levels: '/api/levels',
      videos: '/api/videos'
    },
    documentation: {
      'GET /api/levels': 'Tüm seviyeleri getir',
      'GET /api/levels/:levelId/students': 'Belirli bir seviyedeki öğrencileri getir',
      'POST /api/videos/students/:studentId/videos': 'Öğrenciye video ekle',
      'GET /api/videos/students/:studentId/videos': 'Öğrencinin videolarını getir',
      'GET /api/videos': 'Tüm videoları getir'
    }
  });
});

app.use('/api/levels', levelsRouter);
app.use('/api/videos', videosRouter);

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint bulunamadı',
    requestedUrl: req.originalUrl
  });
});

app.use((error, req, res, next) => {
  console.error('Hata:', error);
  
  res.status(500).json({
    success: false,
    message: 'Sunucu hatası oluştu',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`Bilfen Okul API ${PORT} portunda çalışıyor`);
  console.log(`API Dokümantasyonu: http://localhost:${PORT}`);
  console.log(`Örnek endpoint'ler:`);
  console.log(`- GET http://localhost:${PORT}/api/levels`);
  console.log(`- GET http://localhost:${PORT}/api/levels/1/students`);
  console.log(`- GET http://localhost:${PORT}/api/videos/students/1/videos`);
  console.log(`- POST http://localhost:${PORT}/api/videos/students/1/videos`);
});

module.exports = app; 