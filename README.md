# 📝 Full-Stack Task Manager (Görev Yöneticisi)

Modern teknolojiler kullanılarak geliştirilmiş, sade, hızlı ve şık bir Görev Yöneticisi web uygulaması.
Bu proje, React ve Node.js ekosisteminin gücünü gösteren uçtan uca (full-stack) bir uygulamadır.

![Task Manager Showcase](https://via.placeholder.com/800x400.png?text=Task+Manager+App)

## ✨ Özellikler

- **Gelişmiş Görev Yönetimi**: Görev ekleme, listeleme, silme ve durum güncelleme işlemleri (Tam CRUD).
- **Akıllı Filtreleme**: Görevlerinizi "Tümü", "Bekleyenler" ve "Tamamlananlar" olarak anında filtreleyin.
- **Modern ve Premium Arayüz**: 
  - Göz yormayan karanlık tema (Dark Mode).
  - Modern Glassmorphism (Buzlu cam) efektleri.
  - Akıcı mikro animasyonlar ve şık renk geçişleri (Gradient).
- **Esnek Veri Depolama**: Veritabanı kurulumu gerektirmeyen, hızlı JSON dosya tabanlı veri depolama mimarisi. (İstenirse kolayca MongoDB'ye çevrilebilir).
- **Responsive Tasarım**: Telefondan tablete, bilgisayara kadar her ekranda kusursuz görünüm.

## 🛠️ Kullanılan Teknolojiler

### Frontend (Kullanıcı Arayüzü)
- **Kütüphane**: React 18
- **Geliştirme Ortamı**: Vite (Ultra hızlı derleme)
- **Ağ İstekleri**: Axios
- **Stil**: Modern, saf (vanilla) CSS3 + Özel animasyonlar

### Backend (Sunucu)
- **Çalışma Zamanı**: Node.js
- **Framework**: Express.js
- **Veri Depolama**: Yerel JSON dosyası (`/data/tasks.json` üzerinde kalıcı depolama)
- **Güvenlik & Validasyon**: CORS, express-validator
- **Benzersiz ID Yönetimi**: UUIDv4

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel makinenizde çalıştırmak çok basittir. Veritabanı kurulumuna ihtiyaç duymaz.

### Ön Koşullar
- Node.js (v18 veya daha yeni bir sürüm) yüklü olmalıdır.

### Adım 1: Backend'i Başlatma

1. Yeni bir terminal açın ve backend klasörüne gidin:
```bash
cd backend
```
2. Bağımlılıkları yükleyin:
```bash
npm install
```
3. Sunucuyu başlatın:
```bash
npm run dev
```
> Sunucu http://localhost:5000 adresinde ayağa kalkacaktır. Veriler backend/data/tasks.json içinde güvenle saklanır.

### Adım 2: Frontend'i Başlatma

1. Yeni (ikinci) bir terminal açın ve frontend klasörüne gidin:
```bash
cd frontend
```
2. Bağımlılıkları yükleyin:
```bash
npm install
```
3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```
> Frontend uygulamanız http://localhost:3000 adresinde çalışacaktır. Vite'nin proxy ayarları sayesinde API istekleri doğrudan 5000 portuna iletilir, CORS hataları yaşanmaz.

## 📂 Proje Yapısı

```text
📦 Proje Klasörü
 ┣ 📂 backend/
 ┃ ┣ 📂 config/          # Veritabanı ve dosya tabanlı kayıt ayarları
 ┃ ┣ 📂 controllers/     # İş mantığını barındıran Controller (CRUD) işlemleri
 ┃ ┣ 📂 data/            # tasks.json (Verilerin saklandığı yer)
 ┃ ┣ 📂 middleware/      # İstek doğrulama ve genel hata yakalama fonksiyonları
 ┃ ┣ 📂 routes/          # REST API rotaları
 ┃ ┗ 📜 server.js        # Ana sunucu başlangıç dosyası
 ┃
 ┗ 📂 frontend/
   ┣ 📂 public/          # Statik dosyalar
   ┣ 📂 src/
   ┃ ┣ 📂 components/    # Yeniden kullanılabilir React Bileşenleri (TaskForm, TaskItem, vb.)
   ┃ ┣ 📂 services/      # Axios ile yapılandırılmış API servisleri
   ┃ ┣ 📜 App.jsx        # Ana sayfa bileşeni (State yönetiminin kalbi)
   ┃ ┣ 📜 App.css        # Premium ve modern tasarım kodları
   ┃ ┗ 📜 main.jsx       # DOM render başlangıç noktası
   ┗ 📜 vite.config.js   # Vite ayarları ve Backend proxy yapılandırması
```

---
*Bu proje, full-stack geliştirme yeteneklerini ve temiz kod standartlarını sergilemek amacıyla özenle geliştirilmiştir.*
