// Video ekleme için validasyon
const validateVideoData = (req, res, next) => {
  const { title, filename } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Video başlığı zorunludur ve boş olamaz'
    });
  }

  if (!filename || typeof filename !== 'string' || filename.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Video dosya adı zorunludur ve boş olamaz'
    });
  }

  // Dosya uzantısı kontrolü
  if (!filename.toLowerCase().endsWith('.mp4')) {
    return res.status(400).json({
      success: false,
      message: 'Video dosyası .mp4 uzantılı olmalıdır'
    });
  }

  next();
};

// ID parametresi validasyonu
const validateId = (req, res, next) => {
  const id = req.params.id || req.params.studentId || req.params.levelId;
  
  if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Geçerli bir ID sağlanmalıdır'
    });
  }

  next();
};

// Seviye ID validasyonu
const validateLevelId = async (req, res, next) => {
  const dataManager = require('../utils/dataManager');
  const levelId = parseInt(req.params.levelId);

  try {
    const isValid = await dataManager.isValidLevelId(levelId);
    if (!isValid) {
      return res.status(404).json({
        success: false,
        message: 'Belirtilen seviye bulunamadı'
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Seviye kontrolü sırasında hata oluştu'
    });
  }
};

// Öğrenci ID validasyonu
const validateStudentId = async (req, res, next) => {
  const dataManager = require('../utils/dataManager');
  const studentId = parseInt(req.params.studentId);

  try {
    const student = await dataManager.getStudentById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Belirtilen öğrenci bulunamadı'
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Öğrenci kontrolü sırasında hata oluştu'
    });
  }
};

module.exports = {
  validateVideoData,
  validateId,
  validateLevelId,
  validateStudentId
}; 