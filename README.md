# Bilfen Okul API

Okul öğrencilerini seviyelere atayabilen ve eğitim videoları yönetebilen Node.js REST API uygulaması.

## Özellikler

- Öğrenci seviye yönetimi (1-5. sınıflar)
- Eğitim videosu ekleme ve listeleme
- JSON tabanlı veri saklama
- Kapsamlı validasyon ve hata yönetimi
- RESTful API tasarımı

## Gereksinimler

- Node.js (v14 veya üzeri)
- npm

## Kurulum

1. **Bağımlılıkları yükle:**
```bash
npm install
```

2. **Uygulamayı başlat:**
```bash
npm start
```

3. **Test et:**
```bash
curl http://localhost:3000
```

## API Endpoint'leri

### 1. Tüm Seviyeleri Getir
```http
GET /api/levels
```

### 2. Belirli Bir Seviyedeki Öğrencileri Getir
```http
GET /api/levels/:levelId/students
```

### 3. Öğrenciye Video Ekle
```http
POST /api/videos/students/:studentId/videos
```

**Zorunlu Alanlar:**
- `title`: Video başlığı
- `filename`: Video dosya adı (.mp4 uzantılı)
**Opsiyonel Alanlar:**
- `description`: Video açıklaması
- `duration`: Video süresi
- `subject`: Ders konusu

**Örnek:**
```bash
curl -X POST http://localhost:3000/api/videos/students/1/videos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Kökler ve Sayılar",
    "filename": "koklu_sayilar.mp4",
    "description": "Kökler ve sayılar konusu",
    "duration": "18:30",
    "subject": "Matematik"
  }'
```

### 4. Öğrencinin Videolarını Getir
```http
GET /api/videos/students/:studentId/videos
```

### 5. Tüm Videoları Getir
```http
GET /api/videos
```

## Proje Yapısı

```
school-api/
├── data/                    # JSON veri dosyaları
│   ├── students.json       # Öğrenci verileri
│   ├── levels.json         # Seviye verileri
│   └── videos.json         # Video verileri
├── middleware/              # Middleware'ler
│   └── validation.js       # Validasyon fonksiyonları
├── routes/                 # API route'ları
│   ├── levels.js          # Seviye endpoint'leri
│   └── videos.js          # Video endpoint'leri
├── utils/                  # Yardımcı fonksiyonlar
│   └── dataManager.js     # Veri yönetimi
├── server.js              # Ana server dosyası
├── package.json           # Proje bağımlılıkları
└── README.md             # Bu dosya
```

## Başlangıç Verileri

### Öğrenciler
- 1. Seviye: 5 öğrenci (ID: 1-5)
- 2. Seviye: 5 öğrenci (ID: 6-10)
- 3-5. Seviyeler: Henüz öğrenci yok

### Videolar
- Örnek videolar farklı öğrencilere atanmıştır
- Matematik ve Türkçe dersleri mevcut

```bash
# Tüm seviyeleri getir
curl http://localhost:3000/api/levels

# 1. seviyedeki öğrencileri getir
curl http://localhost:3000/api/levels/1/students

# Öğrenciye video ekle
curl -X POST http://localhost:3000/api/videos/students/1/videos \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Video", "filename": "test.mp4"}'

# Öğrencinin videolarını getir
curl http://localhost:3000/api/videos/students/1/videos
```
