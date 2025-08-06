const fs = require('fs').promises;
const path = require('path');

class DataManager {
  constructor() {
    this.dataPath = path.join(__dirname, '../data');
  }

  //bu blokta JSON dosyası okunur
  async readJsonFile(filename) {
    try {
      const filePath = path.join(this.dataPath, filename);
      const data = await fs.readFile(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`Dosya okuma hatası: ${error.message}`);
    }
  }

  // JSON dosyasına yazar
  async writeJsonFile(filename, data) {
    try {
      const filePath = path.join(this.dataPath, filename);
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
      throw new Error(`Dosya yazma hatası: ${error.message}`);
    }
  }

  // tüm seviyeleri getirir
  async getAllLevels() {
    const data = await this.readJsonFile('levels.json');
    return data.levels;
  }

  // Belirli bir seviyedeki öğrencileri getirir
  async getStudentsByLevel(levelId) {
    const studentsData = await this.readJsonFile('students.json');
    const students = studentsData.students.filter(student => student.level === parseInt(levelId));
    return students;
  }

  // Öğrenci ID'sine göre öğrenci getirir
  async getStudentById(studentId) {
    const studentsData = await this.readJsonFile('students.json');
    const student = studentsData.students.find(s => s.id === parseInt(studentId));
    return student;
  }

  //Öğrenciye video ekleme
  async addVideoToStudent(studentId, videoData) {
    const student = await this.getStudentById(studentId);
    if (!student) {
      throw new Error('Öğrenci bulunamadı');
    }

    const videosData = await this.readJsonFile('videos.json');
    
    const newVideoId = Math.max(...videosData.videos.map(v => v.id), 0) + 1;
    
    const newVideo = {
      id: newVideoId,
      studentId: parseInt(studentId),
      title: videoData.title,
      filename: videoData.filename,
      description: videoData.description || '',
      duration: videoData.duration || '00:00',
      subject: videoData.subject || 'Genel',
      addedAt: new Date().toISOString()
    };

    videosData.videos.push(newVideo);
    await this.writeJsonFile('videos.json', videosData);
    
    return newVideo;
  }

  //Öğrencinin videolarını getirir
  async getVideosByStudentId(studentId) {
    const student = await this.getStudentById(studentId);
    if (!student) {
      throw new Error('Öğrenci bulunamadı');
    }

    const videosData = await this.readJsonFile('videos.json');
    const videos = videosData.videos.filter(video => video.studentId === parseInt(studentId));
    return videos;
  }

  // Seviye ID'sinin geçerli olup olmadığını kontrol eder
  async isValidLevelId(levelId) {
    const levels = await this.getAllLevels();
    return levels.some(level => level.id === parseInt(levelId));
  }
}

module.exports = new DataManager(); 