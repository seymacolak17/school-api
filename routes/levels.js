const express = require('express');
const router = express.Router();
const dataManager = require('../utils/dataManager');
const { validateLevelId } = require('../middleware/validation');

// Mevcuttaki tüm seviyeleri getirir
router.get('/', async (req, res) => {
  try {
    const levels = await dataManager.getAllLevels();
    
    res.json({
      success: true,
      message: 'Seviyeler başarıyla getirildi',
      data: {
        levels,
        totalCount: levels.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Seviyeler getirilirken hata oluştu',
      error: error.message
    });
  }
});

// Belirli bir seviyedeki öğrencileri getirir
router.get('/:levelId/students', validateLevelId, async (req, res) => {
  try {
    const levelId = parseInt(req.params.levelId);
    const students = await dataManager.getStudentsByLevel(levelId);
    
    // Öğrenci sayısına göre mesaj belirleme
    const message = students.length > 0 
      ? `${levelId}. seviyedeki öğrenciler başarıyla getirildi`
      : `${levelId}. seviyede henüz öğrenci bulunmamaktadır`;
    
    res.json({
      success: true,
      message: message,
      data: {
        levelId,
        students,
        studentCount: students.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Öğrenciler getirilirken hata oluştu',
      error: error.message
    });
  }
});

module.exports = router; 