const express = require('express');
const router = express.Router();
const dataManager = require('../utils/dataManager');
const { validateVideoData, validateStudentId } = require('../middleware/validation');

// Bir öğrenciye eğitim videosu ekler
router.post('/students/:studentId/videos', validateStudentId, validateVideoData, async (req, res) => {
  try {
    const studentId = parseInt(req.params.studentId);
    const videoData = req.body;

    const newVideo = await dataManager.addVideoToStudent(studentId, videoData);
    
    res.status(201).json({
      success: true,
      message: 'Video başarıyla öğrenciye eklendi',
      data: {
        video: newVideo,
        studentId
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Video eklenirken hata oluştu',
      error: error.message
    });
  }
});

// Belirli bir öğrencinin tüm eğitim videolarını getirme endpointi
router.get('/students/:studentId/videos', validateStudentId, async (req, res) => {
  try {
    const studentId = parseInt(req.params.studentId);
    const videos = await dataManager.getVideosByStudentId(studentId);
    
    // Video sayısına göre mesaj belirleme
    const message = videos.length > 0 
      ? 'Öğrencinin videoları başarıyla getirildi'
      : 'Bu öğrenciye henüz video atanmamıştır';
    
    res.json({
      success: true,
      message: message,
      data: {
        studentId,
        videos,
        videoCount: videos.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Videolar getirilirken hata oluştu',
      error: error.message
    });
  }
});

// Tüm videoları getirme endpointi
router.get('/', async (req, res) => {
  try {
    const videosData = await dataManager.readJsonFile('videos.json');
    
    res.json({
      success: true,
      message: 'Tüm videolar başarıyla getirildi',
      data: {
        videos: videosData.videos,
        totalCount: videosData.videos.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Videolar getirilirken hata oluştu',
      error: error.message
    });
  }
});

module.exports = router; 