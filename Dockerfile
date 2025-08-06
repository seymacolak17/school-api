FROM node:18-alpine

# Çalışma dizinini ayarla
WORKDIR /app

# Package.json ve package-lock.json dosyalarını kopyala
COPY package.json package-lock.json ./

# bağımlılıkları yükle
RUN npm ci

# uygulama dosyalarını kopyala
COPY . .

# Port 3000'i aç
EXPOSE 3000

# Uygulamayı başlat
CMD ["npm", "start"] 